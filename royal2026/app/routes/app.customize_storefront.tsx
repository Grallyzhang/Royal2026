import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineStack,
  Button,
  ProgressBar,
  Banner,
  Box,
  Badge,
  Grid,
  Modal,
} from "@shopify/polaris";
import { InfoIcon } from "@shopify/polaris-icons";
import { useNavigate, useLoaderData, useSubmit, useActionData } from "react-router";
import { useEffect, useState } from "react";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  const actionType = formData.get("action");

  if (actionType === "setAppEmbed") {
    await prisma.settings.upsert({
      where: { shop },
      update: { appEmbed: true },
      create: { shop, appEmbed: true },
    });
    return { success: true };
  }
  return null;
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  let settings = await prisma.settings.findUnique({ where: { shop } });
  if (!settings) {
    settings = await prisma.settings.create({ data: { shop, appEmbed: false } });
  }

  return { settings };
};
interface BaseSectionItem {
  title: string;
  description: string;
  status: string | null;
  image: string;
  url?: string;
  upgrade?: boolean;
}

interface StorefrontSection {
  title: string;
  banner?: string;
  items: BaseSectionItem[];
}

export default function CustomizeStorefront() {
  const navigate = useNavigate();
  const { settings } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const [isEmbedModalOpen, setIsEmbedModalOpen] = useState(false);

  const sections: StorefrontSection[] = [
    {
      title: "Customize how your loyalty program appears on the storefront",
      items: [
        {
          title: "General style",
          description: "Customize the color and style of the app embed and app blocks.",
          status: null,
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/general-style.png?v=1731654321", // Placeholder or upload asset
          url: "/app/general_style",
        },
        {
          title: "Dedicated loyalty page",
          description: "Encourage customers to sign up, show ways to earn and redeem with a dedicated page.",
          status: settings?.dedicatedPage ? "Active" : "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/dedicated-page.png?v=1731654321",
          url: "/app/dedicated_page",
        },
        {
          title: "Product page: Earning points",
          description: "Show the number of points the customer will earn on the purchase.",
          status: settings?.productPage ? "Active" : "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/product-page.png?v=1731654321",
          url: "/app/product_earning",
        },
        {
          title: "Translate rules & benefits",
          description: "Translate texts like earn/redeem rule names, vip tiers, memberships and referral benefits",
          status: null,
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/translate.png?v=1731654321",
          url: "/app/translate",
        },
      ],
    },
    {
      title: "New customer accounts", 
      items: [
        {
          title: "Orders & Profile page: Point balance",
          description: "Show the point balance on the Orders and/or Profile page.",
          status: settings?.customerAccounts ? "Active" : "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/orders-profile-page.png?v=1731654321",
          upgrade: true,
        },
      ],
    },
  ];

  return (
    <Page title="Customize storefront">
      <BlockStack gap="500">
        <InlineStack align="start">
          <Button onClick={() => setIsEmbedModalOpen(true)}>
            App Embed
          </Button>
          <Box paddingInlineStart="200">
             <Badge tone={settings.appEmbed ? "success" : undefined}>
                {settings.appEmbed ? "Active" : "Inactive"}
             </Badge>
          </Box>
        </InlineStack>

        <Modal
          open={isEmbedModalOpen}
          onClose={() => setIsEmbedModalOpen(false)}
          title="App Embed Status"
          primaryAction={{
            content: 'Go to Embed',
            onAction: () => {
              window.open(`https://${settings.shop}/admin/themes/current/editor?context=apps`, '_blank');
              setIsEmbedModalOpen(false);
            },
          }}
          secondaryActions={[
            {
              content: 'Already Embed',
              onAction: () => {
                submit({ action: "setAppEmbed" }, { method: "post" });
                setIsEmbedModalOpen(false);
              },
            },
          ]}
        >
          <Modal.Section>
            <p>Please confirm if you have enabled the App Embed in your theme settings.</p>
          </Modal.Section>
        </Modal>

        {sections.map((section, sectionIndex) => (
            <Box key={sectionIndex}>
                <BlockStack gap="400">
                    <Text as="h3" variant="headingMd" fontWeight="bold">{section.title}</Text>
                    {section.banner && (
                         <Banner tone="info" icon={InfoIcon}>
                            <p>{section.banner}</p>
                        </Banner>
                    )}
                    <Grid>
                        {section.items.map((item, index) => (
                            <Grid.Cell key={index} columnSpan={{xs: 6, sm: 6, md: 4, lg: 4, xl: 4}}>
                                <Card padding="0">
                                    <BlockStack gap="0">
                                        {/* Placeholder for Image - In real app, use an img tag with proper source */}
                                        <Box background="bg-surface-secondary" minHeight="150px" borderEndStartRadius="0" borderEndEndRadius="0">
                                             <div style={{height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f2f4'}}>
                                                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M21 16V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V16M3 16V8C3 7.44772 3.44772 7 4 7H20C20.5523 7 21 7.44772 21 8V16M3 16H21M7 7V3M17 7V3" stroke="#8c9196" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                             </div>
                                        </Box>
                                        <Box padding="400">
                                            <BlockStack gap="200">
                                                <InlineStack align="space-between">
                                                     <Text as="h3" variant="headingSm" fontWeight="bold">{item.title}</Text>
                                                     {item.status && <Badge>{item.status}</Badge>}
                                                </InlineStack>
                                                <div style={{minHeight: '40px'}}>
                                                    <Text as="p" variant="bodyMd" tone="subdued">{item.description}</Text>
                                                </div>
                                                <InlineStack gap="200">
                                                    <Button onClick={() => item.url && navigate(item.url)}>Customize</Button>

                                                </InlineStack>
                                            </BlockStack>
                                        </Box>
                                    </BlockStack>
                                </Card>
                            </Grid.Cell>
                        ))}
                    </Grid>
                </BlockStack>
            </Box>
        ))}

      </BlockStack>
    </Page>
  );
}
