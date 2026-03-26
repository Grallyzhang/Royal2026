import { useState } from "react";
import { useLoaderData, useSubmit, useNavigation, useNavigate } from "react-router";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  Button,
  Banner,
  Box,
  InlineStack,
  Badge,
  Select,
  TextField,
  Divider,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: { request: Request }) => {
  const { admin, session } = await authenticate.admin(request);
  
  // Fetch store languages and existing metafields
  const response = await admin.graphql(
    `#graphql
    query getShopData {
      shopLocales {
        locale
        name
        primary
        published
      }
      shop {
        metafield(namespace: "loyalty", key: "dedicated_page_content") {
          value
        }
      }
    }`
  );
  
  const responseJson = await response.json();
  const locales = responseJson.data.shopLocales;
  const metafieldContent = responseJson.data.shop?.metafield?.value 
    ? JSON.parse(responseJson.data.shop.metafield.value) 
    : null;

  // Fetch settings if they exist
  let settings = await prisma.settings.findUnique({
    where: { shop: session.shop },
  });

  return { locales, settings, initialTranslations: metafieldContent };
};

export const action = async ({ request }: { request: Request }) => {
  const { admin, session } = await authenticate.admin(request);
  const formData = await request.formData();
  
  const payload = formData.get("payload") as string;

  const shopResponse = await admin.graphql(
    `#graphql
    query {
      shop {
        id
      }
    }`
  );
  const shopData = await shopResponse.json();
  const shopId = shopData.data.shop.id;
  
  // Save to Metafields
  const response = await admin.graphql(
    `#graphql
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields {
          id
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
            namespace: "loyalty",
            key: "dedicated_page_content",
            type: "json",
            value: payload,
            ownerId: shopId,
          }
        ]
      }
    }
  );

  const responseJson = await response.json();
  
  if (responseJson.data?.metafieldsSet?.userErrors?.length > 0) {
    return { success: false, errors: responseJson.data.metafieldsSet.userErrors };
  }

  return { success: true };
};

export default function DedicatedLoyaltyPage() {
  const { locales, initialTranslations } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSaving = navigation.state === "submitting";

  const [selectedLanguage, setSelectedLanguage] = useState(
    locales.find((l: any) => l.primary)?.locale || "en"
  );

  // Translations state mapping
  const [translations, setTranslations] = useState<Record<string, any>>(initialTranslations || {
    en: {
      loggedOutPopup: {
        title: "Join our Loyalty Program for rewards",
        subtitle: "Earn points and redeem them for rewards",
        joinButton: "Join program",
        loginButton: "Log in"
      },
      loggedInPopup: {
        title: "Hi %first_name%,",
        pointBalance: "You have: %point_balance% %points_name%",
        vipStatus: "VIP Status: %Tier_name%",
        subtitle: "Redeem your points for rewards",
        viewRewardsButton: "View rewards",
        earnPointsButton: "Earn points"
      },
      howItWorks: {
        title: "How it works",
        subtitle: "Join our loyalty program for exclusive rewards",
        step1_title: "Sign up",
        step1_desc: "Create an account on our store and get 200 points.",
        step2_title: "Earn points",
        step2_desc: "Place an order and earn 1 point for every $1 spend.",
        step3_title: "Get rewards",
        step3_desc: "Redeem your points for discounts."
      },
      waysToEarn: {
        title: "Ways to earn",
        subtitle: "Earn points with these actions"
      },
      waysToRedeem: {
        title: "Ways to redeem",
        subtitle: "Redeem your points for these discounts and use the discount code"
      }
    }
  });

  const languageOptions = locales.map((lang: any) => ({
    label: `${lang.name} ${lang.primary ? '(Default)' : ''}`,
    value: lang.locale
  }));

  const handleTranslationChange = (section: string, field: string, value: string) => {
    setTranslations(prev => ({
      ...prev,
      [selectedLanguage]: {
        ...prev[selectedLanguage],
        [section]: {
          ...prev[selectedLanguage]?.[section],
          [field]: value
        }
      }
    }));
  };

  const currentT = translations[selectedLanguage] || {};

  const handleSave = () => {
    submit({ payload: JSON.stringify({ translations }) }, { method: "post" });
  };

  return (
    <Page
      backAction={{ 
        content: "Customize Storefront", 
        onAction: () => navigate("/app/customize_storefront") 
      }}
      title="Dedicated loyalty page"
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
                  options={languageOptions}
                  value={selectedLanguage}
                  onChange={setSelectedLanguage}
                />
                <Text as="p" tone="subdued">
                  You're editing translations for this language. Empty fields will fall back to the default language.
                </Text>
              </BlockStack>
            </Card>

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">Logged out pop-up</Text>
                <TextField
                  label="Pop-up title (not logged in)"
                  value={currentT.loggedOutPopup?.title || ""}
                  onChange={(v) => handleTranslationChange('loggedOutPopup', 'title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Pop-up description (not logged in)"
                  value={currentT.loggedOutPopup?.subtitle || ""}
                  onChange={(v) => handleTranslationChange('loggedOutPopup', 'subtitle', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Join now button"
                  value={currentT.loggedOutPopup?.joinButton || ""}
                  onChange={(v) => handleTranslationChange('loggedOutPopup', 'joinButton', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Log in button"
                  value={currentT.loggedOutPopup?.loginButton || ""}
                  onChange={(v) => handleTranslationChange('loggedOutPopup', 'loginButton', v)}
                  autoComplete="off"
                />
              </BlockStack>
            </Card>

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">Logged in pop-up</Text>
                <Text as="p" tone="subdued">Use variables like %first_name%, %point_balance%, %points_name%, %Tier_name%</Text>
                <TextField
                  label="Title"
                  value={currentT.loggedInPopup?.title || ""}
                  onChange={(v) => handleTranslationChange('loggedInPopup', 'title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Point balance title"
                  value={currentT.loggedInPopup?.pointBalance || ""}
                  onChange={(v) => handleTranslationChange('loggedInPopup', 'pointBalance', v)}
                  autoComplete="off"
                />
                <TextField
                  label="VIP status title"
                  value={currentT.loggedInPopup?.vipStatus || ""}
                  onChange={(v) => handleTranslationChange('loggedInPopup', 'vipStatus', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Subtitle"
                  value={currentT.loggedInPopup?.subtitle || ""}
                  onChange={(v) => handleTranslationChange('loggedInPopup', 'subtitle', v)}
                  autoComplete="off"
                />
                <TextField
                  label="View rewards button"
                  value={currentT.loggedInPopup?.viewRewardsButton || ""}
                  onChange={(v) => handleTranslationChange('loggedInPopup', 'viewRewardsButton', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Earn points button"
                  value={currentT.loggedInPopup?.earnPointsButton || ""}
                  onChange={(v) => handleTranslationChange('loggedInPopup', 'earnPointsButton', v)}
                  autoComplete="off"
                />
              </BlockStack>
            </Card>

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">How it works</Text>
                <TextField
                  label="Title"
                  value={currentT.howItWorks?.title || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Subtitle"
                  value={currentT.howItWorks?.subtitle || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'subtitle', v)}
                  autoComplete="off"
                />
                <Divider />
                <Text as="h4" variant="headingSm">Step 1</Text>
                <TextField
                  label="Title"
                  value={currentT.howItWorks?.step1_title || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'step1_title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Description"
                  value={currentT.howItWorks?.step1_desc || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'step1_desc', v)}
                  autoComplete="off"
                  multiline={2}
                />
                <Divider />
                <Text as="h4" variant="headingSm">Step 2</Text>
                <TextField
                  label="Title"
                  value={currentT.howItWorks?.step2_title || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'step2_title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Description"
                  value={currentT.howItWorks?.step2_desc || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'step2_desc', v)}
                  autoComplete="off"
                  multiline={2}
                />
                <Divider />
                <Text as="h4" variant="headingSm">Step 3</Text>
                <TextField
                  label="Title"
                  value={currentT.howItWorks?.step3_title || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'step3_title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Description"
                  value={currentT.howItWorks?.step3_desc || ""}
                  onChange={(v) => handleTranslationChange('howItWorks', 'step3_desc', v)}
                  autoComplete="off"
                  multiline={2}
                />
              </BlockStack>
            </Card>

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">Ways to earn</Text>
                <Text as="p" tone="subdued">Show how your customers can earn points</Text>
                <TextField
                  label="Title"
                  value={currentT.waysToEarn?.title || ""}
                  onChange={(v) => handleTranslationChange('waysToEarn', 'title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Subtitle"
                  value={currentT.waysToEarn?.subtitle || ""}
                  onChange={(v) => handleTranslationChange('waysToEarn', 'subtitle', v)}
                  autoComplete="off"
                />
              </BlockStack>
            </Card>

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">Ways to redeem</Text>
                <Text as="p" tone="subdued">Show how your customers can redeem points</Text>
                <TextField
                  label="Title"
                  value={currentT.waysToRedeem?.title || ""}
                  onChange={(v) => handleTranslationChange('waysToRedeem', 'title', v)}
                  autoComplete="off"
                />
                <TextField
                  label="Subtitle"
                  value={currentT.waysToRedeem?.subtitle || ""}
                  onChange={(v) => handleTranslationChange('waysToRedeem', 'subtitle', v)}
                  autoComplete="off"
                />
              </BlockStack>
            </Card>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
