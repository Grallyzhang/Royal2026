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
import { SearchIcon } from "@shopify/polaris-icons";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFetcher, useNavigation, useSubmit } from "react-router";
import type { Route } from "./+types/app.customers";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

const CUSTOMER_BATCH_SIZE = 100;
const IMPORT_STORAGE_KEY_PREFIX = "customers-import-progress";
const METAFIELDS_SET_MUTATION = `#graphql
  mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
    metafieldsSet(metafields: $metafields) {
      metafields { id }
      userErrors { field message }
    }
  }
`;

type ImportedCustomer = {
  id: string;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  joinedAt: string;
};

type ImportStatus = "idle" | "running" | "paused" | "error" | "completed";

type ImportProgressState = {
  status: ImportStatus;
  processed: number;
  imported: number;
  synced: number;
  rebound: number;
  totalCount: number | null;
  nextCursor: string | null;
  message: string;
  startedAt: string | null;
  updatedAt: string | null;
};

function createInitialImportState(): ImportProgressState {
  return {
    status: "idle",
    processed: 0,
    imported: 0,
    synced: 0,
    rebound: 0,
    totalCount: null,
    nextCursor: null,
    message: "",
    startedAt: null,
    updatedAt: null,
  };
}

function normalizeEmail(email?: string | null) {
  return email?.trim().toLowerCase() || null;
}

function chunkArray<T>(items: T[], size: number) {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

async function safeGetCustomersCount(admin: any) {
  try {
    const response = await admin.graphql(`#graphql
      query {
        customersCount {
          count
        }
      }
    `);
    const payload = await response.json();
    return payload?.data?.customersCount?.count ?? null;
  } catch (error) {
    console.error("Failed to fetch Shopify customer count:", error);
    return null;
  }
}

async function fetchCustomerBatch(admin: any, after: string | null) {
  const response = await admin.graphql(
    `#graphql
      query CustomersBatch($first: Int!, $after: String) {
        customers(first: $first, after: $after) {
          edges {
            cursor
            node {
              id
              email
              firstName
              lastName
              createdAt
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    `,
    {
      variables: {
        first: CUSTOMER_BATCH_SIZE,
        after,
      },
    },
  );

  const payload = await response.json();
  if (payload?.errors?.length) {
    throw new Error(payload.errors.map((item: any) => item.message).join(", "));
  }

  const connection = payload?.data?.customers;
  if (!connection) {
    throw new Error("Failed to fetch customers from Shopify.");
  }

  return {
    customers: (connection.edges || []).map((edge: any) => ({
      id: edge.node.id,
      firstName: edge.node.firstName ?? null,
      lastName: edge.node.lastName ?? null,
      email: edge.node.email ?? null,
      joinedAt: edge.node.createdAt,
    })) as ImportedCustomer[],
    hasNextPage: Boolean(connection.pageInfo?.hasNextPage),
    endCursor: connection.pageInfo?.endCursor || null,
  };
}

async function syncCustomerMetafields(
  admin: any,
  customers: Array<{ id: string; points: number; tier: string; birthday?: string | null }>,
) {
  if (customers.length === 0) return;

  const metafields = customers.flatMap((customer) => {
    const items: any[] = [
      {
        ownerId: customer.id,
        namespace: "$app",
        key: "loyalty_points",
        type: "number_integer",
        value: String(customer.points || 0),
      },
      {
        ownerId: customer.id,
        namespace: "$app",
        key: "loyalty_tier",
        type: "single_line_text_field",
        value: String(customer.tier || "Bronze"),
      },
    ];

    if (customer.birthday) {
      items.push({
        ownerId: customer.id,
        namespace: "$app",
        key: "birthday",
        type: "single_line_text_field",
        value: String(customer.birthday),
      });
    }

    return items;
  });

  for (const chunk of chunkArray(metafields, 25)) {
    await admin.graphql(METAFIELDS_SET_MUTATION, {
      variables: { metafields: chunk },
    });
  }
}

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
    shop,
  };
};

export const action = async ({ request }: Route.ActionArgs) => {
  let admin: any;
  let session: any;

  try {
    const auth = await authenticate.admin(request);
    admin = auth.admin;
    session = auth.session;
  } catch (error) {
    return {
      ok: false,
      code: "UNAUTHORIZED",
      error: "Shopify Admin 会话已失效，请重新打开应用后继续导入。",
    };
  }

  const shop = session.shop;
  const formData = await request.formData();
  const intent = formData.get("intent") as string;

  if (intent === "import_batch" || intent === "import_all") {
    try {
      const cursor = (formData.get("cursor") as string) || null;
      const suppliedTotalCount = Number(formData.get("totalCount") || 0) || null;
      const totalCount = suppliedTotalCount ?? (await safeGetCustomersCount(admin));

      const tiers = await prisma.vipTier.findMany({
        where: { shop },
        orderBy: { entryPoints: "asc" },
      });
      const defaultTier = tiers.length > 0 ? tiers[0].name : "Bronze";

      const { customers: batchCustomers, hasNextPage, endCursor } = await fetchCustomerBatch(admin, cursor);

      if (batchCustomers.length === 0) {
        return {
          ok: true,
          intent: "import_batch",
          processedThisBatch: 0,
          importedThisBatch: 0,
          syncedThisBatch: 0,
          reboundThisBatch: 0,
          totalCount,
          hasNextPage: false,
          nextCursor: null,
        };
      }

      const batchIds = batchCustomers.map((customer) => customer.id);
      const batchEmails = batchCustomers
        .map((customer) => normalizeEmail(customer.email))
        .filter(Boolean) as string[];

      const existingMatches: any[] = await prisma.customer.findMany({
        where: {
          shop,
          OR: [
            { id: { in: batchIds } },
            ...(batchEmails.length > 0 ? [{ email: { in: batchEmails } }] : []),
          ],
        },
      });

      const existingById = new Map<string, any>(existingMatches.map((customer: any) => [customer.id, customer]));
      const existingByEmail = new Map<string, any>(
        existingMatches
          .filter((customer: any) => normalizeEmail(customer.email))
          .map((customer: any) => [normalizeEmail(customer.email) as string, customer]),
      );

      const customersToCreate: any[] = [];
      const customersToSync: Array<{ id: string; points: number; tier: string; birthday?: string | null }> = [];
      const pointTransactionsToCreate: any[] = [];
      let reboundThisBatch = 0;

      await prisma.$transaction(async (tx: any) => {
        for (const storeCustomer of batchCustomers) {
          const exactMatch = existingById.get(storeCustomer.id);
          const normalizedEmail = normalizeEmail(storeCustomer.email);
          const emailMatch = normalizedEmail ? existingByEmail.get(normalizedEmail) : null;

          if (exactMatch) {
            customersToSync.push({
              id: exactMatch.id,
              points: exactMatch.points || 0,
              tier: exactMatch.tier || defaultTier,
              birthday: exactMatch.birthday || null,
            });
            continue;
          }

          if (emailMatch && emailMatch.id !== storeCustomer.id) {
            await tx.customer.create({
              data: {
                id: storeCustomer.id,
                shop,
                points: emailMatch.points || 0,
                lifetimePoints: emailMatch.lifetimePoints || 0,
                tier: emailMatch.tier || defaultTier,
                joinedAt: emailMatch.joinedAt || new Date(storeCustomer.joinedAt),
                firstName: storeCustomer.firstName ?? emailMatch.firstName,
                lastName: storeCustomer.lastName ?? emailMatch.lastName,
                email: storeCustomer.email ?? emailMatch.email,
                birthday: emailMatch.birthday || null,
                ordersCount: emailMatch.ordersCount || 0,
                totalSpent: emailMatch.totalSpent || 0,
              },
            });

            await tx.pointTransaction.updateMany({
              where: {
                customerId: emailMatch.id,
                shop,
              },
              data: {
                customerId: storeCustomer.id,
              },
            });

            await tx.customer.delete({
              where: { id: emailMatch.id },
            });

            reboundThisBatch += 1;
            existingById.set(storeCustomer.id, {
              ...emailMatch,
              id: storeCustomer.id,
              email: storeCustomer.email ?? emailMatch.email,
            });
            if (normalizedEmail) {
              existingByEmail.set(normalizedEmail, {
                ...emailMatch,
                id: storeCustomer.id,
                email: storeCustomer.email ?? emailMatch.email,
              });
            }

            customersToSync.push({
              id: storeCustomer.id,
              points: emailMatch.points || 0,
              tier: emailMatch.tier || defaultTier,
              birthday: emailMatch.birthday || null,
            });
            continue;
          }

          customersToCreate.push({
            id: storeCustomer.id,
            shop,
            points: 0,
            lifetimePoints: 0,
            tier: defaultTier,
            joinedAt: new Date(storeCustomer.joinedAt),
            firstName: storeCustomer.firstName,
            lastName: storeCustomer.lastName,
            email: storeCustomer.email,
          });

          pointTransactionsToCreate.push({
            customerId: storeCustomer.id,
            shop,
            amount: 0,
            type: "TIER_UPGRADE",
            description: defaultTier,
            createdAt: new Date(),
          });

          customersToSync.push({
            id: storeCustomer.id,
            points: 0,
            tier: defaultTier,
            birthday: null,
          });
        }

        if (customersToCreate.length > 0) {
          await tx.customer.createMany({
            data: customersToCreate,
          });
        }

        if (pointTransactionsToCreate.length > 0) {
          await tx.pointTransaction.createMany({
            data: pointTransactionsToCreate,
          });
        }
      });

      await syncCustomerMetafields(admin, customersToSync);

      return {
        ok: true,
        intent: "import_batch",
        processedThisBatch: batchCustomers.length,
        importedThisBatch: customersToCreate.length,
        syncedThisBatch: customersToSync.length,
        reboundThisBatch,
        totalCount,
        hasNextPage,
        nextCursor: hasNextPage ? endCursor : null,
      };
    } catch (error) {
      console.error("Customer import batch failed:", error);
      return {
        ok: false,
        code: "IMPORT_BATCH_FAILED",
        error: error instanceof Error ? error.message : "导入 customers 失败，请重试。",
      };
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
  const { customers, tiers, shop } = loaderData;
  const submit = useSubmit();
  const navigation = useNavigation();
  const importFetcher = useFetcher<typeof action>();

  const resourceName = {
    singular: "customer",
    plural: "customers",
  };

  const [queryValue, setQueryValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPoints, setEditPoints] = useState<string>("0");
  const [editLifetimePoints, setEditLifetimePoints] = useState<string>("0");
  const [editTier, setEditTier] = useState<string>(tiers[0] || "Bronze");
  const [importState, setImportState] = useState<ImportProgressState>(createInitialImportState);
  const cancelRequestedRef = useRef(false);

  const filteredCustomers = useMemo(() => {
    const keyword = queryValue.trim().toLowerCase();
    if (!keyword) return customers;

    return customers.filter((customer: any) => {
      return [customer.name, customer.email, customer.id]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword));
    });
  }, [customers, queryValue]);

  const { selectedResources, allResourcesSelected, handleSelectionChange } =
    useIndexResourceState(filteredCustomers);

  const importStorageKey = `${IMPORT_STORAGE_KEY_PREFIX}:${shop}`;

  const writeImportState = useCallback((nextState: ImportProgressState) => {
    if (typeof window === "undefined") return;

    if (nextState.status === "idle" || nextState.status === "completed") {
      window.localStorage.removeItem(importStorageKey);
      return;
    }

    window.localStorage.setItem(importStorageKey, JSON.stringify(nextState));
  }, [importStorageKey]);

  const triggerImportBatch = useCallback((cursor: string | null, totalCount?: number | null) => {
    const formData = new FormData();
    formData.append("intent", "import_batch");
    if (cursor) {
      formData.append("cursor", cursor);
    }
    if (typeof totalCount === "number" && Number.isFinite(totalCount)) {
      formData.append("totalCount", String(totalCount));
    }
    importFetcher.submit(formData, { method: "post" });
  }, [importFetcher]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedState = window.localStorage.getItem(importStorageKey);
    if (!savedState) return;

    try {
      const parsed = JSON.parse(savedState) as ImportProgressState;
      if (parsed && parsed.status !== "completed") {
        setImportState(parsed);
      }
    } catch {
      window.localStorage.removeItem(importStorageKey);
    }
  }, [importStorageKey]);

  useEffect(() => {
    if (importFetcher.state !== "idle" || !importFetcher.data) return;

    const result: any = importFetcher.data;
    if (!result.ok) {
      setImportState((prev) => {
        const nextState: ImportProgressState = {
          ...prev,
          status: result.code === "UNAUTHORIZED" ? "paused" : "error",
          message: result.error || "导入失败，请重试。",
          updatedAt: new Date().toISOString(),
        };
        writeImportState(nextState);
        return nextState;
      });
      cancelRequestedRef.current = false;
      return;
    }

    if (result.intent !== "import_batch") return;

    let shouldContinue = false;
    let nextCursor: string | null = null;
    let nextTotalCount: number | null = null;

    setImportState((prev) => {
      const totalCount =
        typeof result.totalCount === "number" && Number.isFinite(result.totalCount)
          ? result.totalCount
          : prev.totalCount;

      nextCursor = result.nextCursor || null;
      nextTotalCount = totalCount;

      const nextState: ImportProgressState = {
        ...prev,
        status: result.hasNextPage
          ? (cancelRequestedRef.current ? "paused" : "running")
          : "completed",
        processed: prev.processed + (result.processedThisBatch || 0),
        imported: prev.imported + (result.importedThisBatch || 0),
        synced: prev.synced + (result.syncedThisBatch || 0),
        rebound: prev.rebound + (result.reboundThisBatch || 0),
        totalCount,
        nextCursor,
        message: result.hasNextPage
          ? (cancelRequestedRef.current
              ? "已暂停，可从当前进度继续导入。"
              : "正在分批导入 customers...")
          : "Customers 导入完成。",
        updatedAt: new Date().toISOString(),
      };

      shouldContinue = Boolean(result.hasNextPage && !cancelRequestedRef.current && nextCursor);
      writeImportState(nextState);
      return nextState;
    });

    if (shouldContinue && nextCursor) {
      triggerImportBatch(nextCursor, nextTotalCount);
      return;
    }

    cancelRequestedRef.current = false;
  }, [importFetcher.data, importFetcher.state, triggerImportBatch, writeImportState]);

  const startImport = useCallback(() => {
    if (importFetcher.state !== "idle") return;

    cancelRequestedRef.current = false;
    const nextState: ImportProgressState = {
      ...createInitialImportState(),
      status: "running",
      message: "正在初始化 customers 导入...",
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setImportState(nextState);
    writeImportState(nextState);
    triggerImportBatch(null, null);
  }, [importFetcher.state, triggerImportBatch, writeImportState]);

  const resumeImport = useCallback(() => {
    if (importFetcher.state !== "idle") return;

    cancelRequestedRef.current = false;
    const nextState: ImportProgressState = {
      ...importState,
      status: "running",
      message: "正在继续导入 customers...",
      updatedAt: new Date().toISOString(),
      startedAt: importState.startedAt || new Date().toISOString(),
    };
    setImportState(nextState);
    writeImportState(nextState);
    triggerImportBatch(importState.nextCursor, importState.totalCount);
  }, [importFetcher.state, importState, triggerImportBatch, writeImportState]);

  const pauseImport = useCallback(() => {
    cancelRequestedRef.current = true;
    setImportState((prev) => {
      const nextState: ImportProgressState = {
        ...prev,
        status: prev.processed > 0 ? "paused" : prev.status,
        message: importFetcher.state === "idle"
          ? "导入已暂停，可继续。"
          : "将在当前批次完成后暂停。",
        updatedAt: new Date().toISOString(),
      };
      writeImportState(nextState);
      return nextState;
    });
  }, [importFetcher.state, writeImportState]);

  const importProgress = importState.totalCount && importState.totalCount > 0
    ? Math.min(100, Math.round((importState.processed / importState.totalCount) * 100))
    : (importState.status === "completed" ? 100 : 0);

  const showImportCard =
    importState.status !== "idle" || importFetcher.state !== "idle";

  const importStatusText = {
    idle: "未开始",
    running: "导入中",
    paused: "已暂停",
    error: "失败",
    completed: "已完成",
  }[importState.status];

  const rowMarkup = filteredCustomers.map(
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
          {importState.status === "running" ? (
            <Button tone="critical" onClick={pauseImport}>
              Pause Import
            </Button>
          ) : (
            <Button
              variant="primary"
              loading={importFetcher.state !== "idle"}
              onClick={importState.status === "paused" || importState.status === "error" ? resumeImport : startImport}
            >
              {importState.status === "paused" || importState.status === "error" ? "Continue Import" : "Import"}
            </Button>
          )}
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
        {showImportCard ? (
          <Card>
            <BlockStack gap="300">
              <InlineStack align="space-between" blockAlign="center">
                <Text as="h2" variant="headingMd">
                  Customer Import Progress
                </Text>
                <Text as="span" tone={importState.status === "error" ? "critical" : "subdued"}>
                  {importStatusText}
                </Text>
              </InlineStack>
              <ProgressBar progress={importProgress} size="small" tone="highlight" />
              <InlineStack gap="400" wrap>
                <Text as="span">
                  Processed: {importState.processed}{typeof importState.totalCount === "number" ? ` / ${importState.totalCount}` : ""}
                </Text>
                <Text as="span">Imported: {importState.imported}</Text>
                <Text as="span">Synced: {importState.synced}</Text>
                <Text as="span">Rebound IDs: {importState.rebound}</Text>
              </InlineStack>
              {importState.message ? (
                <Text as="p" tone={importState.status === "error" ? "critical" : "subdued"}>
                  {importState.message}
                </Text>
              ) : null}
              <InlineStack gap="200">
                {importState.status === "running" ? (
                  <Button onClick={pauseImport}>Pause After Current Batch</Button>
                ) : null}
                {(importState.status === "paused" || importState.status === "error") ? (
                  <Button variant="primary" loading={importFetcher.state !== "idle"} onClick={resumeImport}>
                    Continue From Last Cursor
                  </Button>
                ) : null}
                {importState.status === "completed" ? (
                  <Button onClick={startImport}>Run Import Again</Button>
                ) : null}
              </InlineStack>
            </BlockStack>
          </Card>
        ) : null}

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
                itemCount={filteredCustomers.length}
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
