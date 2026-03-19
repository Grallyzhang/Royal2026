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
import { useLoaderData, useSubmit, useNavigation, useNavigate } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: { request: Request }) => {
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
    customers: customers.map((c) => ({
      id: c.id,
      name: `${c.firstName || ""} ${c.lastName || ""}`.trim() || c.id,
      email: c.email || "-",
      points: c.points,
      lifetimePoints: c.lifetimePoints,
      tier: c.tier,
      birthday: "-",
      updated: new Date(c.joinedAt).toISOString().slice(0, 19).replace("T", " "),
    })),
    tiers: tiers.map((t) => t.name),
  };
};

export const action = async ({ request }: { request: Request }) => {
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
      const q = `#graphql\n        query {\n          customers(first: 100${after ? `, after: \"${after}\"` : ""}) {\n            edges { cursor node { id email firstName lastName createdAt } }\n            pageInfo { hasNextPage endCursor }\n          }\n        }`;
      const resp = await admin.graphql(q);
      const json = await resp.json();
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
    await prisma.$transaction([
      prisma.customer.deleteMany({ where: { shop } }),
      prisma.customer.createMany({
        data: all.map((c) => ({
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
    ]);
    return { ok: true, imported: all.length };
  }

  if (intent === "update") {
    const id = formData.get("id") as string;
    const points = parseInt((formData.get("points") as string) || "0", 10);
    const lifetimePoints = parseInt((formData.get("lifetimePoints") as string) || "0", 10);
    // const tier = (formData.get("tier") as string) || "Bronze";
    
    // Auto-calculate tier
    const tiers = await prisma.vipTier.findMany({
      where: { shop },
      orderBy: { entryPoints: "desc" }, // Highest first
    });
    
    let newTier = "Bronze";
    for (const t of tiers) {
      if (lifetimePoints >= t.entryPoints) {
        newTier = t.name;
        break;
      }
    }

    await prisma.customer.update({
      where: { id },
      data: { points, lifetimePoints, tier: newTier },
    });
    return { ok: true };
  }

  return { ok: false };
};

export default function Customers() {
  const { customers, tiers } = useLoaderData<typeof loader>();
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
    ({ id, name, email, points, lifetimePoints, tier, birthday, updated }, index) => (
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
            <Select label="Tier" labelHidden options={tiers.map((t) => ({ label: t, value: t }))} value={editTier} onChange={setEditTier} />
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
