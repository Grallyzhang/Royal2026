import { useState } from "react";
import { data, useLoaderData, useNavigate, useSubmit, useNavigation } from "react-router";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineStack,
  Button,
  ProgressBar,
  TextField,
  RadioButton,
  Checkbox,
  Box,
  Select,
  Divider,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export async function loader({ request }: { request: Request }) {
  await authenticate.admin(request);
  const tiers = await prisma.vipTier.findMany({
    orderBy: { entryPoints: "asc" },
    include: { benefits: true },
  });
  return data({ tiers });
}

export async function action({ request }: { request: Request }) {
  const { admin, session } = await authenticate.admin(request);
  const formData = await request.formData();
  
  // If we are deleting a tier or just syncing
  // For now, let's just fetch all existing tiers and sync them to metafields
  // This action can be triggered by a "Save" or "Sync" button on the main page
  
  const tiers = await prisma.vipTier.findMany({
    orderBy: { entryPoints: "asc" },
    include: { benefits: true },
  });

  const tiersJson = tiers.map((tier: any) => {
    const benefits = tier.benefits.map((b: any) => {
      let val: any = {};
      try {
        val = JSON.parse(b.value || "{}");
      } catch (e) {}
      
      let title = b.type;
      switch (b.type) {
        case "AMOUNT_DISCOUNT": title = `$${val.amount} off`; break;
        case "PERCENTAGE_OFF": title = `${val.percentage}% off`; break;
        case "FREE_SHIPPING": title = `Free Shipping`; break;
        case "PRODUCT_COLLECTION": title = `Free Product`; break;
        case "BONUS_POINTS": title = `${val.points} Bonus Points`; break;
      }
      return { title, type: b.type, value: val };
    });

    return {
      name: tier.name,
      description: tier.description,
      threshold: tier.entryPoints,
      benefits: benefits, // Now an array of objects
      icon: tier.icon,
      defaultIcon: tier.defaultIcon || "bronze"
    };
  });

  const shopData = await admin.graphql(`{ shop { id } }`);
  const shopJson = await shopData.json();
  const shopId = shopJson.data.shop.id;

  await admin.graphql(
    `#graphql
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields {
          id
          namespace
          key
        }
        userErrors {
          field
          message
        }
      }
    }`,
    {
      variables: {
        metafields: [
          {
            ownerId: shopId,
            namespace: "loyalty",
            key: "vip_tiers",
            type: "json",
            value: JSON.stringify(tiersJson),
          },
        ],
      },
    },
  );

  return { success: true };
}

export default function VIPTier() {
  const { tiers } = useLoaderData<typeof loader>();
  const navigate = useNavigate();
  const submit = useSubmit();
  const [status, setStatus] = useState("disabled");
  const [calculation, setCalculation] = useState("total_earned");
  const [expiry, setExpiry] = useState("never");
  const [pointsAway, setPointsAway] = useState("");
  
  // Discount settings
  const [productDiscount, setProductDiscount] = useState(false);
  const [orderDiscount, setOrderDiscount] = useState(false);
  const [freeShipping, setFreeShipping] = useState(false);
  const isSaving = useNavigation().state === "submitting";

  return (
    <Page 
      title="VIP Tiers"
      primaryAction={{
        content: "Save",
        onAction: () => submit(null, { method: "post" }),
        loading: isSaving,
      }}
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
                <Button variant="primary" size="slim" tone="critical">
                  Next
                </Button>
              </InlineStack>
            </InlineStack>
            <ProgressBar progress={33} size="small" tone="highlight" />
          </BlockStack>
        </Card>

        <Layout>
          {/* Left Column - VIP Tiers List */}
          <Layout.Section>
            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingSm">
                  VIP Tiers
                </Text>
                
                <BlockStack gap="400">
                  {tiers.length === 0 ? (
                    <Text as="p" variant="bodyMd" tone="subdued">
                      No VIP tiers created yet. Add your first tier to get started.
                    </Text>
                  ) : (
                    tiers.map((tier: any, index: number) => (
                      <Box key={tier.id} paddingBlockEnd="400">
                        <BlockStack gap="200">
                          <InlineStack align="space-between">
                            <BlockStack gap="200">
                              <Text as="h3" variant="headingSm" fontWeight="bold">
                                {tier.name}
                              </Text>
                              <Text as="p" variant="bodyMd" tone="subdued">
                                Earn {tier.entryPoints} points • {tier.benefits.length} benefits
                              </Text>
                            </BlockStack>
                            <Button variant="plain" onClick={() => navigate(`/app/vip_tier/${tier.id}`)}>Edit</Button>
                          </InlineStack>
                        </BlockStack>
                        {index < tiers.length - 1 && <Box paddingBlockStart="400"><Divider /></Box>}
                      </Box>
                    ))
                  )}

                  <InlineStack align="end">
                    <Button variant="primary" tone="critical" onClick={() => navigate("/app/vip_tier/new")}>Add VIP Tier</Button>
                  </InlineStack>
                </BlockStack>
              </BlockStack>
            </Card>
          </Layout.Section>

          {/* Right Column - Settings */}
          <Layout.Section variant="oneThird">
            <BlockStack gap="500">
              {/* Status */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Status
                  </Text>
                  <Select
                    label="Status"
                    labelHidden
                    options={[{label: 'Disabled', value: 'disabled'}, {label: 'Enabled', value: 'enabled'}]}
                    value={status}
                    onChange={setStatus}
                    disabled
                  />
                  <Text as="p" variant="bodyMd" tone="subdued">
                    VIP tier calculation will start when the program is enabled
                  </Text>
                  <InlineStack>
                    <Button>Upgrade</Button>
                  </InlineStack>
                </BlockStack>
              </Card>

              {/* Tiers calculation */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Tiers calculation
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Calculate tiers based on
                  </Text>
                  <BlockStack gap="200">
                    <RadioButton
                      label="Total points earned"
                      checked={calculation === "total_earned"}
                      id="total_earned"
                      name="calculation"
                      onChange={() => setCalculation("total_earned")}
                    />
                    <RadioButton
                      label="Total amount spent"
                      checked={calculation === "total_spent"}
                      id="total_spent"
                      name="calculation"
                      onChange={() => setCalculation("total_spent")}
                    />
                    <RadioButton
                      label="Custom"
                      checked={calculation === "custom"}
                      id="custom"
                      name="calculation"
                      helpText="Set tiers manually or via Shopify Flow"
                      onChange={() => setCalculation("custom")}
                    />
                  </BlockStack>
                </BlockStack>
              </Card>

              {/* Tier progress expiry */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Tier progress expiry
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Set when tier progress should reset
                  </Text>
                  <BlockStack gap="200">
                    <RadioButton
                      label="Never reset"
                      checked={expiry === "never"}
                      id="never_reset"
                      name="expiry"
                      onChange={() => setExpiry("never")}
                    />
                    <RadioButton
                      label="End of the calendar year"
                      checked={expiry === "calendar_year"}
                      id="calendar_year"
                      name="expiry"
                      onChange={() => setExpiry("calendar_year")}
                    />
                    <RadioButton
                      label="After X months"
                      checked={expiry === "months"}
                      id="after_months"
                      name="expiry"
                      onChange={() => setExpiry("months")}
                    />
                  </BlockStack>
                </BlockStack>
              </Card>

              {/* Approaching next tier trigger */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Approaching next tier trigger
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Set when to send the "approaching next tier" Shopify Flow trigger
                  </Text>
                  <TextField
                    label="Points away"
                    labelHidden
                    value={pointsAway}
                    onChange={setPointsAway}
                    autoComplete="off"
                    suffix="points away"
                    align="right"
                  />
                </BlockStack>
              </Card>

              {/* Additional automatic discount settings */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Additional automatic discount settings
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Combine with other discounts
                  </Text>
                  <BlockStack gap="200">
                    <Checkbox
                      label="Product discount"
                      checked={productDiscount}
                      onChange={setProductDiscount}
                    />
                    <Checkbox
                      label="Order discount"
                      checked={orderDiscount}
                      onChange={setOrderDiscount}
                    />
                    <Checkbox
                      label="Free shipping"
                      checked={freeShipping}
                      onChange={setFreeShipping}
                    />
                  </BlockStack>
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}
