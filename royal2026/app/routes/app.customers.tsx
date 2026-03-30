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
import { useState, useEffect } from "react";
import { useSubmit, useNavigation, useNavigate, useFetcher } from "react-router";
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

  if (intent === "import_chunk") {
    try {
      const after = formData.get("cursor") as string | null;

      // Fetch tiers
      const tiers = await prisma.vipTier.findMany({
        where: { shop },
        orderBy: { entryPoints: "asc" },
      });
      const defaultTier = tiers.length > 0 ? tiers[0].name : "Bronze";

      // Fetch ONE page of customers (max 50 to prevent timeout)
      const q: string = `#graphql
        query {
          customers(first: 50${after ? `, after: "${after}"` : ""}) {
            edges { cursor node { id email firstName lastName createdAt } }
            pageInfo { hasNextPage endCursor }
          }
        }`;
      const resp: any = await admin.graphql(q);
      const json: any = await resp.json();
      
      if (json.errors) {
        throw new Error("GraphQL Error: " + JSON.stringify(json.errors));
      }

      const edges = json.data?.customers?.edges || [];
      const hasNextPage = json.data?.customers?.pageInfo?.hasNextPage || false;
      const endCursor = json.data?.customers?.pageInfo?.endCursor || null;

      const all = edges.map((e: any) => ({
        id: e.node.id,
        firstName: e.node.firstName,
        lastName: e.node.lastName,
        email: e.node.email,
        joinedAt: e.node.createdAt,
      }));

      // Fetch existing customers in THIS chunk to avoid overwriting
      const existingCustomers = await prisma.customer.findMany({
        where: { shop, id: { in: all.map((c: any) => c.id) } },
        select: { id: true, points: true, tier: true, birthday: true }
      });

      const existingIds = new Set(existingCustomers.map((c: any) => c.id));
      const newCustomers = all.filter((c: any) => !existingIds.has(c.id));

      if (newCustomers.length > 0) {
        await prisma.$transaction([
          prisma.customer.createMany({
            data: newCustomers.map((c: any) => ({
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
            data: newCustomers.map((c: any) => ({
              customerId: c.id,
              shop,
              amount: 0,
              type: "TIER_UPGRADE",
              description: defaultTier,
              createdAt: new Date(),
            })),
          })
        ]);
      }

      // Sync metafields for all (both new and existing in this chunk)
      // Shopify limits metafieldsSet to 25 items per request. We batch 8 customers (~24 metafields) per request.
      const allToSync = [
        ...newCustomers.map((c: any) => ({ id: c.id, points: 0, tier: defaultTier, birthday: null })), 
        ...existingCustomers
      ];
      
      for (let i = 0; i < allToSync.length; i += 8) {
        const batch = allToSync.slice(i, i + 8);
        const metafieldsInput = batch.flatMap((c: any) => {
          const m = [
            {
              ownerId: c.id,
              namespace: "$app",
              key: "loyalty_points",
              type: "number_integer",
              value: String(c.points || 0),
            },
            {
              ownerId: c.id,
              namespace: "$app",
              key: "loyalty_tier",
              type: "single_line_text_field",
              value: String(c.tier || defaultTier),
            }
          ];
          if (c.birthday) {
            m.push({
              ownerId: c.id,
              namespace: "$app",
              key: "birthday",
              type: "single_line_text_field",
              value: String(c.birthday),
            });
          }
          return m;
        });

        if (metafieldsInput.length > 0) {
          const mResp = await admin.graphql(
            `#graphql
            mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
              metafieldsSet(metafields: $metafields) {
                userErrors { field message }
              }
            }`,
            { variables: { metafields: metafieldsInput } }
          );
          const mJson = await mResp.json();
          const userErrors = mJson.data?.metafieldsSet?.userErrors || [];
          if (userErrors.length > 0) {
            console.error("Metafield Set User Errors:", userErrors);
            // Optionally throw here, or just log to continue
            // throw new Error("Metafield Set Error: " + JSON.stringify(userErrors));
          }
        }
      }

      return { ok: true, imported: newCustomers.length, processed: all.length, hasNextPage, endCursor };
    } catch (error: any) {
      console.error("Import chunk failed:", error);
      return { ok: false, error: error.message || String(error) };
    }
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
  const fetcher = useFetcher();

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

  const [isImporting, setIsImporting] = useState(false);
  const [importStats, setImportStats] = useState({ processed: 0, imported: 0 });
  const [importError, setImportError] = useState<string | null>(null);

  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data && isImporting) {
      const data: any = fetcher.data;
      if (data.ok) {
        setImportStats(prev => ({
          processed: prev.processed + (data.processed || 0),
          imported: prev.imported + (data.imported || 0)
        }));

        if (data.hasNextPage && data.endCursor) {
          const fd = new FormData();
          fd.append("intent", "import_chunk");
          fd.append("cursor", data.endCursor);
          fetcher.submit(fd, { method: "post" });
        } else {
          setIsImporting(false);
          submit(null, { method: "get" }); // Refresh page to show new customers
        }
      } else {
        setIsImporting(false);
        setImportError(data.error || "An unknown error occurred during import.");
      }
    }
  }, [fetcher.state, fetcher.data, isImporting, submit, fetcher]);

  const handleStartImport = () => {
    setIsImporting(true);
    setImportError(null);
    setImportStats({ processed: 0, imported: 0 });
    const fd = new FormData();
    fd.append("intent", "import_chunk");
    fetcher.submit(fd, { method: "post" });
  };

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
          <Button variant="primary" loading={isImporting} onClick={handleStartImport}>
            {isImporting ? `Importing... (${importStats.processed} processed)` : "Import"}
          </Button>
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

        {importError && (
          <Card>
            <BlockStack gap="400">
              <Text as="h2" variant="bodyMd" fontWeight="medium" tone="critical">
                Error during import: {importError}
              </Text>
            </BlockStack>
          </Card>
        )}

        {isImporting && (
          <Card>
            <BlockStack gap="400">
              <Text as="h2" variant="bodyMd" fontWeight="medium">
                Importing customers in background... ({importStats.processed} processed so far, please wait)
              </Text>
              <ProgressBar progress={100} size="small" tone="highlight" />
            </BlockStack>
          </Card>
        )}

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
