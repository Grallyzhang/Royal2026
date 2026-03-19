import { render } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { 
  extend,
  BlockStack, 
  Card, 
  Text,
  Button,
  InlineStack,
  Heading,
  Divider,
  View
} from '@shopify/ui-extensions/customer-account';

// --- Helper Functions ---
async function fetchCustomerData() {
  // In a real implementation, this would fetch from your app's API
  // For now, we'll use mock data
  const mockCustomer = {
    id: "customer123",
    name: "John Doe",
    email: "john@example.com",
    points: 1100,
    lifetimePoints: 1500,
    tier: "Bronze",
    referralCode: "NzE5MTUwMzIwODYyMA"
  };

  const mockLoyaltyData = {
    vipTiers: [
      {
        name: "Bronze",
        entryPoints: 0,
        benefits: ["5% discount", "Free shipping on orders over $50"]
      },
      {
        name: "Silver",
        entryPoints: 10000,
        benefits: ["8% discount", "Free shipping on all orders"]
      },
      {
        name: "Gold",
        entryPoints: 25000,
        benefits: ["10% discount", "Free shipping on all orders", "Early access to sales"]
      }
    ],
    pointsExpiration: {
      points: 100,
      expiryDate: "2027-03-09"
    }
  };

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    customer: mockCustomer,
    loyaltyData: mockLoyaltyData
  };
}

// --- Order Index & Profile Block ---
function LoyaltySummaryBlock() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomerData().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <Card padding="base">
        <Text>Loading your points...</Text>
      </Card>
    );
  }

  return (
    <Card padding="base">
      <BlockStack spacing="loose">
        <InlineStack inlineAlignment="space-between" blockAlignment="center">
          <BlockStack spacing="tight">
            <Text size="large">You have: {data?.customer?.points || 0} points</Text>
            {data?.loyaltyData?.pointsExpiration && (
              <Text appearance="subdued">
                {data.loyaltyData.pointsExpiration.points} Points expire on: {data.loyaltyData.pointsExpiration.expiryDate}
              </Text>
            )}
          </BlockStack>
          <Button to="extension:customer-account-ui/">
            View rewards
          </Button>
        </InlineStack>
      </BlockStack>
    </Card>
  );
}

// --- Full Page ---
function FullLoyaltyPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomerData().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View padding="base">
        <BlockStack inlineAlignment="center">
          <Text>Loading loyalty information...</Text>
        </BlockStack>
      </View>
    );
  }

  const { customer, loyaltyData } = data;
  const currentTier = loyaltyData?.vipTiers?.find(tier => tier.name === customer?.tier) || loyaltyData?.vipTiers?.[0];

  return (
    <BlockStack spacing="extraLoose">
      {/* Points Summary */}
      <Card padding="base">
        <BlockStack spacing="loose">
          <InlineStack inlineAlignment="space-between" blockAlignment="center">
            <BlockStack spacing="tight">
              <InlineStack spacing="tight" blockAlignment="center">
                <Text>You have:</Text>
                <Heading level={3}>{customer?.points || 0} points</Heading>
              </InlineStack>
              {loyaltyData?.pointsExpiration && (
                <Text appearance="subdued">
                  {loyaltyData.pointsExpiration.points} Points expire on: {loyaltyData.pointsExpiration.expiryDate}
                </Text>
              )}
            </BlockStack>
            <Button>Redeem points</Button>
          </InlineStack>
        </BlockStack>
      </Card>

      {/* VIP Tiers */}
      <Card padding="base">
        <BlockStack spacing="loose">
          <Heading level={2}>VIP Tiers</Heading>
          
          <InlineStack inlineAlignment="space-between" blockAlignment="center">
            <BlockStack spacing="tight">
              <Text appearance="subdued">Current Tier</Text>
              <Heading level={3}>{currentTier?.name || 'Bronze'}</Heading>
            </BlockStack>
          </InlineStack>

          <BlockStack spacing="tight">
            <Text appearance="subdued">Benefits</Text>
            {currentTier?.benefits?.map((benefit, index) => (
              <Text key={index}>• {benefit}</Text>
            ))}
          </BlockStack>
        </BlockStack>
      </Card>
    </BlockStack>
  );
}

// --- Exports ---
export default extend('customer-account.order-index.block.render', (root, api) => {
  render(<LoyaltySummaryBlock />, root);
});

export const profile = extend('customer-account.profile.block.render', (root, api) => {
  render(<LoyaltySummaryBlock />, root);
});

export const fullPage = extend('customer-account.page.render', (root, api) => {
  render(<FullLoyaltyPage />, root);
});