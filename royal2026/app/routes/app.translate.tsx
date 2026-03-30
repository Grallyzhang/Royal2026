import { useState, useCallback, useEffect, useMemo } from "react";
import { useLoaderData, useSubmit, useActionData, useNavigation, useNavigate } from "react-router";
import {
  Page, Layout, Card, Text, BlockStack, Select, TextField, Banner, FormLayout, Divider
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: { request: Request }) => {
  const { admin, session } = await authenticate.admin(request);
  const shop = session.shop;

  const response = await admin.graphql(`
    #graphql
    query {
      shopLocales {
        locale
        name
        primary
        published
      }
    }
  `);
  const data = await response.json();
  const shopLocales = data.data.shopLocales || [];
  
  const programSetting = await prisma.programSetting.findUnique({ where: { shop } });
  const basePointsName = programSetting?.pointsName || "point";
  const waysToEarn = programSetting?.waysToEarn ? JSON.parse(programSetting.waysToEarn) : [];
  const waysToRedeem = programSetting?.waysToRedeem ? JSON.parse(programSetting.waysToRedeem) : [];

  const vipTiers = await prisma.vipTier.findMany({
    where: { shop },
    orderBy: { entryPoints: "asc" },
    include: { benefits: true },
  });

  const translations = await prisma.translation.findMany({ where: { shop } });

  return {
    shopLocales,
    basePointsName,
    waysToEarn,
    waysToRedeem,
    vipTiers,
    translations
  };
};

export const action = async ({ request }: { request: Request }) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const locale = formData.get("locale") as string;
  const payloadStr = formData.get("payload") as string;

  if (locale && payloadStr) {
    const payload = JSON.parse(payloadStr);
    
    // Process upserts sequentially or in parallel
    const operations = Object.entries(payload).map(([key, value]) => {
      if (typeof value === "string") {
        return prisma.translation.upsert({
          where: {
            shop_locale_key: { shop, locale, key },
          },
          update: { value },
          create: { shop, locale, key, value },
        });
      }
      return null;
    }).filter(Boolean);

    await Promise.all(operations);
  }

  return { success: true };
};

export default function TranslateRules() {
  const { shopLocales, basePointsName, waysToEarn, waysToRedeem, vipTiers, translations } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSaving = navigation.state === "submitting";

  const defaultLocale = shopLocales.find((l: any) => l.primary)?.locale || "en";
  const [selectedLocale, setSelectedLocale] = useState(defaultLocale);
  
  const selectedLocaleData = shopLocales.find((l: any) => l.locale === selectedLocale);
  const isPrimary = selectedLocaleData?.primary;

  const [formValues, setFormValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const initialValues: Record<string, string> = {};
    translations.forEach((t: any) => {
      if (t.locale === selectedLocale) {
        initialValues[t.key] = t.value;
      }
    });
    setFormValues(initialValues);
  }, [selectedLocale, translations]);

  const handleLocaleChange = useCallback((value: string) => {
    setSelectedLocale(value);
  }, []);

  const handleChange = (key: string, value: string) => {
    setFormValues(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    submit(
      {
        locale: selectedLocale,
        payload: JSON.stringify(formValues),
      },
      { method: "post" }
    );
  };

  // Helper to get value
  const getVal = (key: string) => formValues[key] || "";

  return (
    <Page
      title="Translate rules & benefits"
      backAction={{ 
        content: "Customize storefront", 
        onAction: () => navigate("/app/customize_storefront") 
      }}
      primaryAction={{
        content: "Save",
        onAction: handleSave,
        loading: isSaving,
      }}
    >
      <Layout>
        <Layout.Section>
          <BlockStack gap="500">
            <Card>
              <BlockStack gap="400">
                <Select
                  label="Language"
                  options={shopLocales.map((l: any) => ({
                    label: `${l.name} ${l.primary ? "(Default)" : ""}`,
                    value: l.locale,
                  }))}
                  value={selectedLocale}
                  onChange={handleLocaleChange}
                />
                
                {isPrimary && (
                  <Banner tone="info">
                    <p>You're editing the default language.</p>
                  </Banner>
                )}
              </BlockStack>
            </Card>

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">Points program</Text>
                <FormLayout>
                  <TextField
                    label="Points name (singular)"
                    value={getVal("pointsNameSingular")}
                    onChange={(val) => handleChange("pointsNameSingular", val)}
                    autoComplete="off"
                    placeholder={isPrimary ? basePointsName : `e.g. ${basePointsName}`}
                  />
                  <TextField
                    label="Points name (plural)"
                    value={getVal("pointsNamePlural")}
                    onChange={(val) => handleChange("pointsNamePlural", val)}
                    autoComplete="off"
                    placeholder={isPrimary ? `${basePointsName}s` : `e.g. ${basePointsName}s`}
                  />
                </FormLayout>
              </BlockStack>
            </Card>

            {waysToEarn.length > 0 && (
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingMd">Ways to earn points</Text>
                  <FormLayout>
                    {waysToEarn.map((rule: any) => (
                      <TextField
                        key={`earnRule_${rule.type}`}
                        label={`${rule.title} - Earning rule title`}
                        value={getVal(`earnRule_${rule.type}`)}
                        onChange={(val) => handleChange(`earnRule_${rule.type}`, val)}
                        autoComplete="off"
                        placeholder={isPrimary ? rule.title : `e.g. ${rule.title}`}
                      />
                    ))}
                  </FormLayout>
                </BlockStack>
              </Card>
            )}

            {waysToRedeem.length > 0 && (
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingMd">Ways to redeem points</Text>
                  <FormLayout>
                    {waysToRedeem.map((rule: any) => (
                      <TextField
                        key={`redeemRule_${rule.id}`}
                        label={`${rule.title} - Reward title`}
                        value={getVal(`redeemRule_${rule.id}`)}
                        onChange={(val) => handleChange(`redeemRule_${rule.id}`, val)}
                        autoComplete="off"
                        placeholder={isPrimary ? rule.title : `e.g. ${rule.title}`}
                      />
                    ))}
                  </FormLayout>
                </BlockStack>
              </Card>
            )}

            {vipTiers.length > 0 && (
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingMd">VIP tiers</Text>
                  
                  <Text as="h4" variant="headingSm">VIP tier names</Text>
                  <FormLayout>
                    {vipTiers.map((tier: any, index: number) => (
                      <TextField
                        key={`vipTier_${tier.id}_name`}
                        label={`Level ${index} - ${tier.name}`}
                        value={getVal(`vipTier_${tier.id}_name`)}
                        onChange={(val) => handleChange(`vipTier_${tier.id}_name`, val)}
                        autoComplete="off"
                        placeholder={isPrimary ? tier.name : `e.g. ${tier.name}`}
                      />
                    ))}
                  </FormLayout>

                  <Divider />
                  
                  <Text as="h4" variant="headingSm">VIP tier benefits</Text>
                  <FormLayout>
                    {vipTiers.flatMap((tier: any, index: number) => 
                      tier.benefits.map((b: any) => {
                        let title = b.type;
                        try {
                          const val = JSON.parse(b.value || "{}");
                          switch (b.type) {
                            case "AMOUNT_DISCOUNT": title = `$${val.amount} off`; break;
                            case "PERCENTAGE_OFF": title = `${val.percentage}% off`; break;
                            case "FREE_SHIPPING": title = `Free Shipping`; break;
                            case "PRODUCT_COLLECTION": title = `Free Product`; break;
                            case "BONUS_POINTS": title = `${val.points} Bonus Points`; break;
                          }
                        } catch (e) {}

                        return (
                          <TextField
                            key={`vipBenefit_${b.id}_title`}
                            label={`Level ${index} - ${title}`}
                            value={getVal(`vipBenefit_${b.id}_title`)}
                            onChange={(val) => handleChange(`vipBenefit_${b.id}_title`, val)}
                            autoComplete="off"
                            placeholder={isPrimary ? title : `e.g. ${title}`}
                          />
                        );
                      })
                    )}
                  </FormLayout>
                </BlockStack>
              </Card>
            )}

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">Referrals</Text>
                <FormLayout>
                  <TextField
                    label="Referrer reward title"
                    value={getVal("referralReferrerReward")}
                    onChange={(val) => handleChange("referralReferrerReward", val)}
                    autoComplete="off"
                    placeholder={isPrimary ? "Referrals" : "e.g. Referrals"}
                  />
                  <TextField
                    label="Referred friend reward title"
                    value={getVal("referralFriendReward")}
                    onChange={(val) => handleChange("referralFriendReward", val)}
                    autoComplete="off"
                    placeholder={isPrimary ? "Referrals" : "e.g. Referrals"}
                  />
                </FormLayout>
              </BlockStack>
            </Card>

          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
