import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineStack,
  Button,
  ProgressBar,
  IndexTable,
  useIndexResourceState,
  TextField,
  Box,
  Select,
} from "@shopify/polaris";
import { SearchIcon, GiftCardIcon } from "@shopify/polaris-icons";
import { useState } from "react";
import { useSubmit, useNavigation, useNavigate } from "react-router";
import type { Route } from "./+types/app.customers";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: Route.LoaderArgs) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  const customers = await prisma.customer.findMany({
    where: { shop },
    orderBy: { joinedAt: "desc" },
  });

  const tiers = await prisma.vipTier.findMany({
    where: { shop },
    orderBy: { entryPoints: "asc" },
    select: { name: true },
  });

  return {
    customers: customers.map((c: any) => {
      const fullName = `${c.firstName || ""} ${c.lastName || ""}`.trim();
      return {
        id: c.id,
        name: fullName || c.email || c.id,
        email: c.email || "-",
        points: c.points,
        lifetimePoints: c.lifetimePoints,
        tier: c.tier,
        birthday: "-",
        updated: new Date(c.joinedAt).toISOString().slice(0, 19).replace("T", " "),
      };
    }),
    tiers: tiers.map((t: any) => t.name),
  };
};

export const action = async ({ request }: Route.ActionArgs) => {
  const { admin, session } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const intent = formData.get("intent") as string;

  if (intent === "import_all") {
    // Fetch tiers
    const tiers = await prisma.vipTier.findMany({
      where: { shop },
      orderBy: { entryPoints: "asc" },
    });
    
    // Determine default tier (lowest entry points)
    const defaultTier = tiers.length > 0 ? tiers[0].name : "Bronze";

    let all: any[] = [];
    let after: string | null = null;
    let hasNext = true;
    while (hasNext) {
      const q: string = `#graphql\n        query {\n          customers(first: 100${after ? `, after: \"${after}\"` : ""}) {\n            edges { cursor node { id email firstName lastName createdAt } }\n            pageInfo { hasNextPage endCursor }\n          }\n        }`;
      const resp: any = await admin.graphql(q);
      const json: any = await resp.json();
      const edges = json.data.customers.edges || [];
      all = all.concat(
        edges.map((e: any) => ({
          id: e.node.id,
          firstName: e.node.firstName,
          lastName: e.node.lastName,
          email: e.node.email,
          joinedAt: e.node.createdAt,
        }))
      );
      hasNext = json.data.customers.pageInfo.hasNextPage;
      after = json.data.customers.pageInfo.endCursor;
    }

    // Fetch existing customers to avoid overwriting them
    const existingCustomers = await prisma.customer.findMany({
      where: { shop },
      select: { email: true, id: true }
    });

    const existingEmails = new Set(existingCustomers.map((c: any) => c.email).filter(Boolean));
    const existingIds = new Set(existingCustomers.map((c: any) => c.id));

    // Filter out customers that already exist (by email or ID)
    const newCustomers = all.filter(c => !existingIds.has(c.id) && (!c.email || !existingEmails.has(c.email)));

    if (newCustomers.length > 0) {
      await prisma.$transaction([
        prisma.customer.createMany({
          data: newCustomers.map((c) => ({
            id: c.id,
            shop,
            points: 0,
            lifetimePoints: 0,
            tier: defaultTier,
            joinedAt: new Date(c.joinedAt),
            firstName: c.firstName,
            lastName: c.lastName,
            email: c.email,
          })),
        }),
        prisma.pointTransaction.createMany({
          data: newCustomers.map((c) => ({
            customerId: c.id,
            shop,
            amount: 0,
            type: "TIER_UPGRADE",
            description: defaultTier,
            createdAt: new Date(),
          })),
        })
      ]);
      
      // Initialize app metafields for new customers
      for (const c of newCustomers) {
        await admin.graphql(
          `#graphql
          mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
            metafieldsSet(metafields: $metafields) {
              metafields { id }
              userErrors { field message }
            }
          }`,
          {
            variables: {
              metafields: [
                {
                  ownerId: c.id,
                  namespace: "$app",
                  key: "loyalty_points",
                  type: "number_integer",
                  value: "0",
                },
                {
                  ownerId: c.id,
                  namespace: "$app",
                  key: "loyalty_tier",
                  type: "single_line_text_field",
                  value: String(defaultTier),
                }
              ]
            }
          }
        );
      }
    }
    
    // Also try to sync existing customers if their metafields are missing/out of sync
    for (const ec of existingCustomers) {
        const fullCustomer = await prisma.customer.findUnique({ where: { id: ec.id } });
        if (fullCustomer) {
            await admin.graphql(
              `#graphql
              mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
                metafieldsSet(metafields: $metafields) {
                  metafields { id }
                  userErrors { field message }
                }
              }`,
              {
                variables: {
                  metafields: [
                    {
                      ownerId: ec.id,
                      namespace: "$app",
                      key: "loyalty_points",
                      type: "number_integer",
                      value: String(fullCustomer.points || 0),
                    },
                    {
                      ownerId: ec.id,
                      namespace: "$app",
                      key: "loyalty_tier",
                      type: "single_line_text_field",
                      value: String(fullCustomer.tier || "Bronze"),
                    },
                    ...(fullCustomer.birthday ? [{
                      ownerId: ec.id,
                      namespace: "$app",
                      key: "birthday",
                      type: "single_line_text_field",
                      value: String(fullCustomer.birthday),
                    }] : [])
                  ]
                }
              }
            );
        }
    }
    
    return { ok: true, imported: newCustomers.length };
  }

  if (intent === "update") {
    const id = formData.get("id") as string;
    const points = parseInt((formData.get("points") as string) || "0", 10);
    const lifetimePoints = parseInt((formData.get("lifetimePoints") as string) || "0", 10);
    const manualTier = formData.get("tier") as string;
    
    // Auto-calculate tier based on lifetime points if manualTier is not provided
    const tiers = await prisma.vipTier.findMany({
      where: { shop },
      orderBy: { entryPoints: "desc" }, // Highest first
    });
    
    let newTier = manualTier || "Bronze";
    if (!manualTier) {
      for (const t of tiers) {
        if (lifetimePoints >= t.entryPoints) {
          newTier = t.name;
          break;
        }
      }
    }

    const customer = await prisma.customer.findUnique({ where: { id } });
    const oldTier = customer?.tier || "Bronze";

    await prisma.customer.update({
      where: { id },
      data: { points, lifetimePoints, tier: newTier },
    });

    if (oldTier !== newTier) {
      await prisma.pointTransaction.create({
        data: {
          customerId: id,
          shop,
          amount: 0,
          type: "TIER_UPGRADE",
          description: newTier,
          createdAt: new Date(),
        }
      });
    }

    // Sync points to customer app metafield
    await admin.graphql(
      `#graphql
      mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields { id }
          userErrors { field message }
        }
      }`,
      {
        variables: {
          metafields: [
            {
              ownerId: id,
              namespace: "$app",
              key: "loyalty_points",
              type: "number_integer",
              value: String(points),
            },
            {
              ownerId: id,
              namespace: "$app",
              key: "loyalty_tier",
              type: "single_line_text_field",
              value: String(newTier),
            }
          ]
        }
      }
    );

    // Sync activity to customer metafield
    const recentActivity = await prisma.pointTransaction.findMany({
      where: { customerId: id },
      orderBy: { createdAt: 'desc' },
      take: 10
    });

    await admin.graphql(
      `#graphql
      mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields { id }
          userErrors { field message }
        }
      }`,
      {
        variables: {
          metafields: [
            {
              ownerId: id,
              namespace: "loyalty",
              key: "activity",
              type: "json",
              value: JSON.stringify(recentActivity),
            }
          ]
        }
      }
    );

    return { ok: true };
  }

  if (intent === "reset_tasks") {
    const id = formData.get("id") as string;
    
    // Delete all one-time task records for this customer so they can be completed again
    await prisma.pointTransaction.deleteMany({
      where: {
        customerId: id,
        shop,
        type: "EARN",
        description: {
          not: "PLACE_ORDER"
        }
      }
    });

    // We can also sync the activity to metafield to reflect this immediately
    const recentActivity = await prisma.pointTransaction.findMany({
      where: { customerId: id },
      orderBy: { createdAt: 'desc' },
      take: 10
    });

    await admin.graphql(
      `#graphql
      mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields { id }
          userErrors { field message }
        }
      }`,
      {
        variables: {
          metafields: [
            {
              ownerId: id,
              namespace: "loyalty",
              key: "activity",
              type: "json",
              value: JSON.stringify(recentActivity),
            }
          ]
        }
      }
    );

    return { ok: true };
  }

  return { ok: false };
};

export default function Customers({ loaderData }: Route.ComponentProps) {
  const { customers, tiers } = loaderData;
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();

  const resourceName = {
    singular: "customer",
    plural: "customers",
  };

  const { selectedResources, allResourcesSelected, handleSelectionChange } =
    useIndexResourceState(customers);

  const [queryValue, setQueryValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPoints, setEditPoints] = useState<string>("0");
  const [editLifetimePoints, setEditLifetimePoints] = useState<string>("0");
  const [editTier, setEditTier] = useState<string>(tiers[0] || "Bronze");

  const rowMarkup = customers.map(
    ({ id, name, email, points, lifetimePoints, tier, birthday, updated }: any, index: number) => (
      <IndexTable.Row
        id={id}
        key={id}
        selected={selectedResources.includes(id)}
        position={index}
      >
        <IndexTable.Cell>
          <Text variant="bodyMd" fontWeight="bold" as="span">
            {name}
          </Text>
        </IndexTable.Cell>
        <IndexTable.Cell>{email}</IndexTable.Cell>
        <IndexTable.Cell>
          {editingId === id ? (
            <BlockStack gap="200">
               <TextField value={editPoints} onChange={setEditPoints} type="number" autoComplete="off" label="Balance"  />
               <TextField value={editLifetimePoints} onChange={setEditLifetimePoints} type="number" autoComplete="off" label="Lifetime"  />
            </BlockStack>
          ) : (
            <BlockStack>
               <Text as="span">Balance: {points}</Text>
               <Text as="span" tone="subdued">Lifetime: {lifetimePoints || 0}</Text>
            </BlockStack>
          )}
        </IndexTable.Cell>
        <IndexTable.Cell>
          {editingId === id ? (
            <Select label="Tier" labelHidden options={tiers.map((t: string) => ({ label: t, value: t }))} value={editTier} onChange={setEditTier} />
          ) : (
            tier
          )}
        </IndexTable.Cell>
        <IndexTable.Cell>{birthday}</IndexTable.Cell>
        <IndexTable.Cell>{updated}</IndexTable.Cell>
        <IndexTable.Cell>
          {editingId === id ? (
            <InlineStack gap="200">
              <Button
                size="slim"
                onClick={() => {
                  const fd = new FormData();
                  fd.append("intent", "update");
                  fd.append("id", id);
                  fd.append("points", editPoints);
                  fd.append("lifetimePoints", editLifetimePoints);
                  fd.append("tier", editTier);
                  submit(fd, { method: "post" });
                  setEditingId(null);
                }}
              >
                Save
              </Button>
              <Button size="slim" variant="plain" onClick={() => setEditingId(null)}>Cancel</Button>
              <Button size="slim" variant="plain" tone="critical" onClick={() => { 
                const fd = new FormData(); 
                fd.append("intent", "reset_tasks"); 
                fd.append("id", id); 
                submit(fd, { method: "post" });
                setEditingId(null);
              }}>Reset Tasks</Button>
            </InlineStack>
          ) : (
            <Button size="slim" variant="plain" onClick={() => { setEditingId(id); setEditPoints(String(points)); setEditLifetimePoints(String(lifetimePoints || 0)); setEditTier(tier); }}>Edit</Button>
          )}
        </IndexTable.Cell>
      </IndexTable.Row>
    )
  );

  return (
    <Page
      title="Customers"
      primaryAction={
        <InlineStack gap="200">
          <Button variant="primary" loading={navigation.state === "submitting"} onClick={() => { const fd = new FormData(); fd.append("intent", "import_all"); submit(fd, { method: "post" }); }}>Import</Button>
          <Button onClick={() => {
            const headers = ["id","name","email","points","tier","updated"]; 
            const rows = customers.map((c: any) => [c.id, c.name, c.email, c.points, c.tier, c.updated].map((v) => String(v).replace(/\"/g, '"')).join(","));
            const csv = [headers.join(","), ...rows].join("\n");
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "customers.csv";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }}>Export</Button>
        </InlineStack>
      }
    >
      <BlockStack gap="500">

        {/* Progress Bar Section */}
        <Card>
          <BlockStack gap="400">
            <InlineStack align="space-between">
              <Text as="h2" variant="bodyMd" fontWeight="medium">
                2/6 Steps <strong>Set up points program</strong>
              </Text>
              <InlineStack gap="200">
                <Button size="slim">Skip</Button>
                <Button variant="primary" size="slim">
                  Next
                </Button>
              </InlineStack>
            </InlineStack>
            <ProgressBar progress={33} size="small" tone="highlight" />
          </BlockStack>
        </Card>

        <Layout>
          <Layout.Section>
            <Card padding="0">
              <Box padding="400">
                  <TextField
                    label="Search customers"
                    labelHidden
                    value={queryValue}
                    onChange={setQueryValue}
                    autoComplete="off"
                    prefix={<SearchIcon />}
                    placeholder="Search"
                  />
              </Box>
              <IndexTable
                resourceName={resourceName}
                itemCount={customers.length}
                selectedItemsCount={
                  allResourcesSelected ? "All" : selectedResources.length
                }
                onSelectionChange={handleSelectionChange}
                headings={[
                  { title: "Name" },
                  { title: "Email" },
                  { title: "Point" },
                  { title: "Tier" },
                  { title: "Birthday" },
                  { title: "Updated" },
                  { title: "Actions" },
                ]}
              >
                {rowMarkup}
              </IndexTable>
            </Card>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}
