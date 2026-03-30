import { useState, useCallback, useEffect } from "react";
import { useLoaderData, useSubmit, useNavigation, useActionData } from "react-router";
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
  Popover,
  ActionList,
  Box,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

import { WaysToEarn } from "../components/WaysToEarn";

import { WaysToRedeem } from "../components/WaysToRedeem";

export const loader = async ({ request }: { request: Request }) => {
  const { admin, session } = await authenticate.admin(request);
  const response = await admin.graphql(
    `#graphql
      query {
        collections(first: 50) {
          edges {
            node {
              id
              title
            }
          }
        }
      }`
  );
  const responseJson = await response.json();
  
  // Fetch existing settings or return defaults
  let settings = await prisma.programSetting.findUnique({
    where: { shop: session.shop },
  });

  if (!settings) {
    settings = await prisma.programSetting.create({
      data: { shop: session.shop }
    });
  }

  const vipTiers = await prisma.vipTier.findMany({
    where: { shop: session.shop },
    select: { id: true, name: true }
  });

  return {
    collections: responseJson.data.collections.edges.map((edge: any) => ({
      id: edge.node.id,
      title: edge.node.title,
    })),
    vipTiers,
    settings
  };
};

export const action = async ({ request }: { request: Request }) => {
  const { admin, session } = await authenticate.admin(request);
  const formData = await request.formData();
  
  const payload = JSON.parse(formData.get("payload") as string);
  
  await prisma.programSetting.update({
    where: { shop: session.shop },
    data: {
      pointsName: payload.pointsName,
      discountCodePrefix: payload.discountCodePrefix,
      pointExpiry: payload.pointExpiry,
      pointExpiryMonths: payload.pointExpiryMonths ? parseInt(payload.pointExpiryMonths) : null,
      excludeShipping: payload.excludeShipping,
      excludeTaxes: payload.excludeTaxes,
      deductPoints: payload.deductPoints,
      excludedTags: payload.excludedTags,
      maxPointsPerCustomer: payload.maxPointsPerCustomer ? parseInt(payload.maxPointsPerCustomer) : null,
      waysToEarn: JSON.stringify(payload.waysToEarn),
      waysToRedeem: JSON.stringify(payload.waysToRedeem)
    }
  });

  // Sync to Metafields for Storefront access
  const metafields = [
    {
      namespace: "loyalty",
      key: "ways_to_earn",
      type: "json",
      value: JSON.stringify(payload.waysToEarn),
    },
    {
      namespace: "loyalty",
      key: "ways_to_redeem",
      type: "json",
      value: JSON.stringify(payload.waysToRedeem),
    },
    {
      namespace: "loyalty",
      key: "points_name",
      type: "single_line_text_field",
      value: payload.pointsName,
    },
    {
      namespace: "loyalty",
      key: "discount_code_prefix",
      type: "single_line_text_field",
      value: payload.discountCodePrefix || "LOV",
    }
  ];
  
  const shopData = await admin.graphql(`{ shop { id } }`);
  const shopJson = await shopData.json();
  const shopId = shopJson.data.shop.id;

  for (const field of metafields) {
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
              namespace: field.namespace,
              key: field.key,
              type: field.type,
              value: field.value,
            },
          ],
        },
      },
    );
  }

  return { success: true };
};

export default function ProgramSetting() {
  const { collections, vipTiers, settings } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSaving = navigation.state === "submitting";
  
  const [pointsName, setPointsName] = useState(settings.pointsName || "points");
  const [prefix, setPrefix] = useState(settings.discountCodePrefix || "LOV");
  const [expiry, setExpiry] = useState(settings.pointExpiry || "never");
  const [expiryMonths, setExpiryMonths] = useState(settings.pointExpiryMonths?.toString() || "");
  const [deductPoints, setDeductPoints] = useState(settings.deductPoints || "never");
  const [customerTags, setCustomerTags] = useState(settings.excludedTags || "");
  const [maxPoints, setMaxPoints] = useState(!!settings.maxPointsPerCustomer);
  const [maxPointsValue, setMaxPointsValue] = useState(settings.maxPointsPerCustomer?.toString() || "");
  const [excludeShipping, setExcludeShipping] = useState(settings.excludeShipping || false);
  const [excludeTaxes, setExcludeTaxes] = useState(settings.excludeTaxes || false);

  // Parse JSON for ways
  const initialWaysToEarn = settings.waysToEarn ? JSON.parse(settings.waysToEarn) : [];
  const initialWaysToRedeem = settings.waysToRedeem ? JSON.parse(settings.waysToRedeem) : [];

  const [activeEarnRules, setActiveEarnRules] = useState(initialWaysToEarn);
  const [activeRedeemRules, setActiveRedeemRules] = useState(initialWaysToRedeem);

  const handleSave = () => {
    const payload = {
      pointsName,
      discountCodePrefix: prefix,
      pointExpiry: expiry,
      pointExpiryMonths: expiry === "months" ? expiryMonths : null,
      excludeShipping,
      excludeTaxes,
      deductPoints,
      excludedTags: customerTags,
      maxPointsPerCustomer: maxPoints ? maxPointsValue : null,
      waysToEarn: activeEarnRules,
      waysToRedeem: activeRedeemRules
    };

    submit(
      { payload: JSON.stringify(payload) },
      { method: "post" }
    );
  };

  return (
    <Page 
      title="Loyalty program"
      primaryAction={{
        content: "Save",
        onAction: handleSave,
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
          {/* Left Column */}
          <Layout.Section>
            <BlockStack gap="500">
              <WaysToEarn 
                activeRules={activeEarnRules} 
                onChange={setActiveEarnRules} 
                pointsName={pointsName} 
              />

              <WaysToRedeem 
                collections={collections} 
                vipTiers={vipTiers} 
                activeRules={activeRedeemRules}
                onChange={setActiveRedeemRules}
                pointsName={pointsName}
              />
            </BlockStack>
          </Layout.Section>

          {/* Right Column (Settings) */}
          <Layout.Section variant="oneThird">
            <BlockStack gap="500">
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Points name
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    This will be visible for customers on the storefront
                  </Text>
                  <TextField
                    label="Points name"
                    labelHidden
                    value={pointsName}
                    onChange={setPointsName}
                    autoComplete="off"
                  />
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Discount code prefix
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Customize the prefix for all loyalty program discount codes.
                    Previous codes will remain valid.
                  </Text>
                  <TextField
                    label="Prefix"
                    value={prefix}
                    onChange={setPrefix}
                    autoComplete="off"
                    helpText="3-4 letters only"
                  />
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Point expiry
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Set an expiry date for points after customer inactivity.
                  </Text>
                  <BlockStack gap="200">
                    <RadioButton
                      label="Never expire"
                      checked={expiry === "never"}
                      id="never"
                      name="expiry"
                      onChange={() => setExpiry("never")}
                    />
                    <RadioButton
                      label="Expire after X months"
                      checked={expiry === "months"}
                      id="months"
                      name="expiry"
                      onChange={() => setExpiry("months")}
                    />
                    {expiry === "months" && (
                      <Box paddingInlineStart="400">
                        <TextField
                          label="Months"
                          type="number"
                          value={expiryMonths}
                          onChange={setExpiryMonths}
                          autoComplete="off"
                        />
                      </Box>
                    )}
                  </BlockStack>
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Point calculation for orders
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Calculate points
                  </Text>
                  <BlockStack gap="200">
                    <Checkbox label="Excluding shipping" checked={excludeShipping} onChange={setExcludeShipping} />
                    <Checkbox label="Excluding taxes" checked={excludeTaxes} onChange={setExcludeTaxes} />
                  </BlockStack>
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Automatically deduct points
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Automatically deduct points when an order is refunded
                  </Text>
                  <BlockStack gap="200">
                    <RadioButton
                      label="Never"
                      checked={deductPoints === "never"}
                      id="deductNever"
                      name="deductPoints"
                      onChange={() => setDeductPoints("never")}
                    />
                    <RadioButton
                      label="Refunded/partially refunded"
                      checked={deductPoints === "refunded"}
                      id="deductRefunded"
                      name="deductPoints"
                      onChange={() => setDeductPoints("refunded")}
                    />
                  </BlockStack>
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Exclude customers
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Exclude customers from earning and redeeming points based on
                    their tags
                  </Text>
                  <TextField
                    label="Customer Tags"
                    value={customerTags}
                    onChange={setCustomerTags}
                    autoComplete="off"
                    placeholder="Customer Tags"
                  />
                  <Checkbox
                    label="Set maximum number of points earned per customer"
                    checked={maxPoints}
                    onChange={setMaxPoints}
                  />
                  {maxPoints && (
                    <Box paddingInlineStart="400">
                      <TextField
                        label="Maximum Points"
                        type="number"
                        value={maxPointsValue}
                        onChange={setMaxPointsValue}
                        autoComplete="off"
                      />
                    </Box>
                  )}
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}
