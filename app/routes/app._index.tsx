import { useLoaderData } from "react-router";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineStack,
  Button,
  ProgressBar,
  Box,
  Badge,
  Divider,
} from "@shopify/polaris";
import { useLoaderData } from "react-router";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineStack,
  Button,
  ProgressBar,
  Box,
  Badge,
  Divider,
} from "@shopify/polaris";
import { DatabaseIcon } from "@shopify/polaris-icons";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: { request: Request }) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  // Fetch metrics
  const totalRevenue = await prisma.customer.aggregate({
    _sum: {
      totalSpent: true,
    },
    where: {
      shop,
    },
  });

  const totalPoints = await prisma.customer.aggregate({
    _sum: {
      points: true,
    },
    where: {
      shop,
    },
  });

  const activeMembersCount = await prisma.customer.count({
    where: {
      shop,
      ordersCount: {
        gt: 0,
      },
    },
  });

  const newMembersCount = await prisma.customer.count({
    where: {
      shop,
      joinedAt: {
        gte: new Date(new Date().setDate(new Date().getDate() - 30)), // Last 30 days
      },
    },
  });

  // Calculate redemption rate (simplified: points redeemed / total points earned if we tracked earned vs redeemed separately, 
  // but for now let's just use a placeholder or 0 if no transactions)
  // Assuming we need to query PointTransaction for better accuracy, but let's keep it simple for now or fetch transactions
  const totalRedeemed = await prisma.pointTransaction.aggregate({
      _sum: {
          amount: true
      },
      where: {
          shop,
          type: "REDEEM"
      }
  });
   const totalEarned = await prisma.pointTransaction.aggregate({
      _sum: {
          amount: true
      },
      where: {
          shop,
          type: "EARN"
      }
  });

  const redemptionRate = totalEarned._sum.amount ? Math.round(( (totalRedeemed._sum.amount || 0) / totalEarned._sum.amount) * 100) : 0;


  // Fetch settings
  let settings = await prisma.settings.findUnique({
    where: { shop },
  });

  if (!settings) {
    settings = await prisma.settings.create({
      data: {
        shop,
      },
    });
  }

  // Fetch programs status
  const programTypes = ["POINTS", "VIP", "PAID", "REFERRAL"];
  const programsData = await Promise.all(
    programTypes.map(async (type) => {
      const program = await prisma.program.findUnique({
        where: {
          shop_type: {
            shop,
            type,
          },
        },
      });
      return {
        label: type.charAt(0) + type.slice(1).toLowerCase().replace("_", " ") + (type === "POINTS" ? " program" : type === "VIP" ? " tiers" : type === "PAID" ? " memberships" : "s"),
        status: program?.status === "ACTIVE" ? "On" : "Off",
      };
    })
  );


  return {
    metrics: {
      revenue: `$${totalRevenue._sum.totalSpent || 0}`,
      pointsEarned: `${totalPoints._sum.points || 0}`,
      redemptionRate: `${redemptionRate}%`,
      activeMembers: `${activeMembersCount}`,
      newMembers: `${newMembersCount}`,
    },
    planLimit: {
      used: activeMembersCount, // Placeholder logic: using active members as proxy for orders/usage
      total: 150,
    },
    storefrontStatus: [
      { label: "App embed status", status: settings.appEmbed ? "active" : "inactive" },
      { label: "Redeem points in cart", status: settings.redeemInCart ? "active" : "inactive" },
      { label: "Dedicated loyalty page", status: settings.dedicatedPage ? "active" : "inactive" }, // Simplified
      { label: "Customer accounts", status: settings.customerAccounts ? "active" : "inactive" },
      { label: "Thank you page", status: settings.thankYouPage ? "active" : "inactive" },
      { label: "Product page", status: settings.productPage ? "active" : "inactive" },
      { label: "Checkout", status: settings.checkout ? "active" : "inactive" },
      { label: "Upsell paid membership in cart", status: settings.upsellInCart ? "active" : "inactive" },
    ],
    programs: programsData,
  };
};

export default function Index() {
  const { metrics, planLimit, storefrontStatus, programs } = useLoaderData<typeof loader>();

  return (
    <Page title="Love Loyalty">
      <BlockStack gap="500">
        {/* Setup Progress */}
        <Card>
          <BlockStack gap="400">
            <InlineStack align="space-between">
              <Text as="h2" variant="bodyMd" fontWeight="medium">
                2/6 Steps <strong>Set up points program</strong>
              </Text>
              <InlineStack gap="200">
                <Button size="slim">Skip</Button>
                <Button variant="primary" size="slim">Next</Button>
              </InlineStack>
            </InlineStack>
            <ProgressBar progress={33} size="small" tone="highlight" />
          </BlockStack>
        </Card>

        <InlineStack>
             <Button icon={DatabaseIcon}>Custom</Button>
        </InlineStack>

        {/* Metrics Grid */}
        <Layout>
          <Layout.Section variant="oneThird">
            <Card>
              <BlockStack gap="200">
                <Text as="h3" variant="headingSm" fontWeight="medium">
                  Revenue generated
                </Text>
                <Text as="p" variant="headingxl">
                  {metrics.revenue}
                </Text>
              </BlockStack>
            </Card>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <Card>
              <BlockStack gap="200">
                <Text as="h3" variant="headingSm" fontWeight="medium">
                  Points earned
                </Text>
                <Text as="p" variant="headingxl">
                  {metrics.pointsEarned}
                </Text>
              </BlockStack>
            </Card>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <Card>
              <BlockStack gap="200">
                <Text as="h3" variant="headingSm" fontWeight="medium">
                  Redemption rate
                </Text>
                <Text as="p" variant="headingxl">
                  {metrics.redemptionRate}
                </Text>
              </BlockStack>
            </Card>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <Card>
              <BlockStack gap="200">
                <Text as="h3" variant="headingSm" fontWeight="medium">
                  Active members
                </Text>
                <Text as="p" variant="headingxl">
                  {metrics.activeMembers}
                </Text>
              </BlockStack>
            </Card>
          </Layout.Section>
          <Layout.Section variant="oneThird">
            <Card>
              <BlockStack gap="200">
                <Text as="h3" variant="headingSm" fontWeight="medium">
                  New members
                </Text>
                <Text as="p" variant="headingxl">
                  {metrics.newMembers}
                </Text>
              </BlockStack>
            </Card>
          </Layout.Section>
        </Layout>

        {/* Plan Limit */}
        <Card>
          <BlockStack gap="400">
            <Text as="h3" variant="headingSm">
              Free plan order limit
            </Text>
            <ProgressBar
              progress={(planLimit.used / planLimit.total) * 100}
              size="large"
            />
            <Text as="p" variant="bodyMd" tone="subdued">
              {planLimit.used}/{planLimit.total} orders used from the Free plan
              monthly limit. Upgrade your plan for unlimited orders.
            </Text>
            <InlineStack>
              <Button>Upgrade</Button>
            </InlineStack>
          </BlockStack>
        </Card>

        {/* Main Content Columns */}
        <Layout>
          {/* Show loyalty program on the storefront */}
          <Layout.Section variant="oneHalf">
            <Card>
              <BlockStack gap="400">
                <InlineStack align="space-between">
                  <Text as="h3" variant="headingSm">
                    Show loyalty program on the storefront
                  </Text>
                </InlineStack>
                <BlockStack gap="400">
                  {storefrontStatus.map((item, index) => (
                    <Box key={index}>
                        <InlineStack align="space-between" blockAlign="center">
                          <Text as="span" variant="bodyMd">
                            {item.label}
                          </Text>
                          <Badge tone={item.status === "inactive" ? undefined : "info"}>
                            {item.status === "inactive" ? "Inactive" : item.status}
                          </Badge>
                        </InlineStack>
                    </Box>
                  ))}
                  <InlineStack gap="300">
                    <Button>Customize</Button>
                    <Button variant="plain">Need help?</Button>
                  </InlineStack>
                </BlockStack>
              </BlockStack>
            </Card>
          </Layout.Section>

          {/* Set up your programs */}
          <Layout.Section variant="oneHalf">
            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingSm">
                  Set up your programs
                </Text>
                <BlockStack gap="400">
                  {programs.map((program, index) => (
                    <div key={index}>
                        <InlineStack align="space-between" blockAlign="center">
                          <InlineStack gap="200">
                            <Text as="span" variant="bodyMd">
                              {program.label}
                            </Text>
                            <Badge>{program.status}</Badge>
                          </InlineStack>
                          <Button>Set up</Button>
                        </InlineStack>
                        {index < programs.length - 1 && (
                            <Box paddingBlockStart="400">
                                <Divider />
                            </Box>
                        )}
                    </div>
                  ))}
                </BlockStack>
              </BlockStack>
            </Card>
          </Layout.Section>
        </Layout>

        {/* Get started */}
        <Card>
            <InlineStack align="space-between" blockAlign="center">
                <BlockStack gap="400">
                    <Text as="h3" variant="headingSm">Get started</Text>
                    <Text as="p" variant="bodyMd">If you need help setting up your loyalty program feel free to book a call or check out our Helpdesk.</Text>
                    <InlineStack gap="300">
                        <Button>Book a call</Button>
                        <Button variant="plain">Need help?</Button>
                    </InlineStack>
                </BlockStack>
                {/* Illustration would go here */}
            </InlineStack>
        </Card>
      </BlockStack>
    </Page>
  );
}
