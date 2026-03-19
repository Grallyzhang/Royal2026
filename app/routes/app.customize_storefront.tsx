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
} from "@shopify/polaris";
import { InfoIcon } from "@shopify/polaris-icons";
import { useNavigate, useLoaderData } from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  let settings = await prisma.settings.findUnique({ where: { shop } });
  if (!settings) {
    settings = await prisma.settings.create({ data: { shop } });
  }
  return { settings };
};

export default function CustomizeStorefront() {
  const navigate = useNavigate();
  const { settings } = useLoaderData<typeof loader>();
  const sections = [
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
          title: "Cart: Earn and redeem points",
          description: "Show points earned and redeem options in the cart drawer or cart page.",
          status: settings?.redeemInCart ? "Active" : "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/cart-earn-redeem.png?v=1731654321",
          url: "/app/cart_loyalty",
        },

        {
          title: "Dedicated loyalty page",
          description: "Encourage customers to sign up, show ways to earn and redeem with a dedicated page.",
          status: "6 / 7 active",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/dedicated-page.png?v=1731654321",
          url: "/app/dedicated_page",
        },
        {
          title: "Thank you page: Join program & Refer a friend",
          description: "Encourage customers to join the loyalty program and/or refer a friend on the Thank you page.",
          status: "0 / 2 active",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/thank-you-page.png?v=1731654321",
          upgrade: true,
        },
        {
          title: "Product page: Earning points",
          description: "Show the number of points the customer will earn on the purchase.",
          status: "Active",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/product-page.png?v=1731654321",
          url: "/app/product_earning",
        },
        {
          title: "Translate rules & benefits",
          description: "Translate texts like earn/redeem rule names, vip tiers, memberships and referral benefits",
          status: null,
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/translate.png?v=1731654321",
        },
      ],
    },
    {
      title: "New customer accounts",
      items: [
        {
          title: "Loyalty Account Page",
          description: "Show current point balance, ways to earn and redeem on a the dedicated page in customer accounts.",
          status: "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/loyalty-account-page.png?v=1731654321",
          upgrade: true,
        },
        {
          title: "Orders & Profile page: Point balance",
          description: "Show the point balance on the Orders and/or Profile page.",
          status: "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/orders-profile-page.png?v=1731654321",
          upgrade: true,
        },
        {
          title: "Order Status page: Points earned",
          description: "Show the number of points earned for an order on the Order Status page.",
          status: "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/order-status-page.png?v=1731654321",
          upgrade: true,
        },

      ],
    },
    {
      title: "Classic customer accounts",
      items: [
        {
          title: "Account page: Point balance",
          description: "Show current point balance, ways to earn and redeem on the account page.",
          status: "Inactive",
          image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/classic-account-page.png?v=1731654321",
          upgrade: true,
        },

      ],
    },
    {
        title: "Checkout",
        banner: "Available only on the Shopify Plus plan.",
        items: [
            {
                title: "Redeem rewards at checkout",
                description: "Let customers redeem points for rewards at checkout",
                status: "Inactive",
                image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/checkout-redeem.png?v=1731654321",
                upgrade: true,
            },
            {
                title: "Potential points earned",
                description: "Show the number of points the customer will earn with the purchase at Checkout",
                status: "Inactive",
                image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/checkout-points.png?v=1731654321",
                upgrade: true,
            },
            {
                title: "Paid membership upsell",
                description: "Upsell paid membership at Checkout",
                status: "Inactive",
                image: "https://cdn.shopify.com/s/files/1/0583/6465/7734/files/checkout-upsell.png?v=1731654321",
                upgrade: true,
            },
        ]
    }
  ];

  return (
    <Page title="Customize storefront">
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

        <Banner title="Need help customizing the storefront?" tone="info" onDismiss={() => {}}>
          <p>We're happy to help you activate the app on the storefront and make any styling changes. Free of charge.</p>
          <Box paddingBlockStart="200">
            <Button>Set up help</Button>
          </Box>
        </Banner>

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
