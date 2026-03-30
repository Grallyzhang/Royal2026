import { useLoaderData, useSubmit, useNavigate } from "react-router";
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
  Select,
} from "@shopify/polaris";
import { DatabaseIcon } from "@shopify/polaris-icons";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: { request: Request }) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  
  const url = new URL(request.url);
  const dateRange = url.searchParams.get("dateRange") || "last30";
  
  let startDate = new Date();
  if (dateRange === "today") {
    startDate.setHours(0, 0, 0, 0);
  } else if (dateRange === "last7") {
    startDate.setDate(startDate.getDate() - 7);
  } else if (dateRange === "last30") {
    startDate.setDate(startDate.getDate() - 30);
  } else if (dateRange === "last90") {
    startDate.setDate(startDate.getDate() - 90);
  } else if (dateRange === "last365") {
    startDate.setDate(startDate.getDate() - 365);
  }

  // Fetch metrics
  const totalEarned = await prisma.pointTransaction.aggregate({
    _sum: {
      amount: true,
    },
    where: {
      shop,
      type: "EARN",
      createdAt: dateRange === "all" ? undefined : { gte: startDate },
    },
  });

  const activeMembersCount = await prisma.customer.count({
    where: {
      shop,
      ordersCount: {
        gt: 0,
      },
      // Using joinedAt instead of updatedAt since updatedAt is not available in the generated Prisma client yet
      joinedAt: dateRange === "all" ? undefined : { gte: startDate },
    },
  });

  const newMembersCount = await prisma.customer.count({
    where: {
      shop,
      joinedAt: dateRange === "all" ? undefined : { gte: startDate },
    },
  });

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
  const programSetting = await prisma.programSetting.findUnique({ where: { shop } });
  const pointsOn = programSetting ? 
    ((programSetting.waysToEarn && JSON.parse(programSetting.waysToEarn).length > 0) || 
     (programSetting.waysToRedeem && JSON.parse(programSetting.waysToRedeem).length > 0)) 
    : false;

  const vipTiersCount = await prisma.vipTier.count({ where: { shop } });
  const vipOn = vipTiersCount > 0;

  const referralSetting = await prisma.referralSetting.findUnique({ where: { shop } });
  const referralOn = referralSetting?.status === "enabled";

  const programsData = [
    { label: "Points program", status: pointsOn ? "On" : "Off", url: "/app/additional" },
    { label: "Vip tiers", status: vipOn ? "On" : "Off", url: "/app/vip_tier" },
    { label: "Referrals", status: referralOn ? "On" : "Off", url: "/app/referrals" },
  ];


  return {
    metrics: {
      pointsEarned: `${totalEarned._sum.amount || 0}`,
      activeMembers: `${activeMembersCount}`,
      newMembers: `${newMembersCount}`,
    },
    dateRange,
    planLimit: {
      used: activeMembersCount, // Placeholder logic: using active members as proxy for orders/usage
      total: 150,
    },
    storefrontStatus: [
      { label: "App embed status", status: settings.appEmbed ? "active" : "inactive" },
      { label: "Dedicated loyalty page", status: settings.dedicatedPage ? "active" : "inactive" },
      { label: "Product page: Earning points", status: settings.productPage ? "active" : "inactive" },
      { label: "Translate rules & benefits", status: "active" }, // Assuming active or handled differently
      { label: "Orders & Profile page: Point balance", status: settings.customerAccounts ? "active" : "inactive" },
    ],
    programs: programsData,
  };
};

export default function Index() {
  const { metrics, planLimit, storefrontStatus, programs, dateRange } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigate = useNavigate();

  const handleDateRangeChange = (value: string) => {
    submit({ dateRange: value }, { method: "get" });
  };

  return (
    <Page title="Royal2026">
      <BlockStack gap="500">
        <InlineStack>
          <Select
            label="Date range"
            labelHidden
            options={[
              { label: "Today", value: "today" },
              { label: "Last 7 days", value: "last7" },
              { label: "Last 30 days", value: "last30" },
              { label: "Last 90 days", value: "last90" },
              { label: "Last 365 days", value: "last365" },
              { label: "All time", value: "all" },
            ]}
            value={dateRange}
            onChange={handleDateRangeChange}
          />
        </InlineStack>

        {/* Metrics Grid */}
        <Layout>
          <Layout.Section variant="oneThird">
            <Card>
              <BlockStack gap="200">
                <Text as="h3" variant="headingSm" fontWeight="medium">
                  Points earned
                </Text>
                <Text as="p" variant="headingXl">
                  {metrics.pointsEarned}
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
                <Text as="p" variant="headingXl">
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
                <Text as="p" variant="headingXl">
                  {metrics.newMembers}
                </Text>
              </BlockStack>
            </Card>
          </Layout.Section>
        </Layout>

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
                    <Button onClick={() => navigate('/app/customize_storefront')}>Customize</Button>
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
                            <Badge tone={program.status === "On" ? "success" : undefined}>{program.status}</Badge>
                          </InlineStack>
                          <Button onClick={() => navigate(program.url)}>Set up</Button>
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
      </BlockStack>
    </Page>
  );
}
