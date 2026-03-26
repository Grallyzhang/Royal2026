import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect } from 'preact/hooks';

export default async () => {
  render(<OrderPoint />, document.body);
};

function OrderPoint() {
  const { i18n } = shopify;
  const [points, setPoints] = useState(null);

  useEffect(() => {
    const fetchPoints = async () => {
      try {
        const query = {
          query: `query { 
            customer { 
              metafield(namespace: "loyalty", key: "points") { 
                value 
              } 
            } 
          }`
        };

        const response = await fetch('shopify://customer-account/api/unstable/graphql.json', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(query),
        });

        const result = await response.json();
        const value = result?.data?.customer?.metafield?.value;
        setPoints(value ? parseInt(value, 10) : 0);
      } catch (error) {
        console.error('Error fetching points:', error);
        setPoints(0);
      }
    };

    fetchPoints();
  }, []);

  return (
    <s-box
      padding="base"
      border="base"
      borderRadius="base"
      background="base"
    >
      <s-grid gridTemplateColumns="1fr auto" alignContent="center">
        <s-stack direction="block" gap="none">
          <s-text type="strong">
            {points !== null 
              ? i18n.translate('orderPoint.title', { points }) 
              : 'Loading...'}
          </s-text>
          <s-text color="subdued">
            {i18n.translate('orderPoint.description')}
          </s-text>
        </s-stack>
        
        <s-button href="shopify:customer-account/profile">
          Go to Royalty Page
        </s-button>
        <s-text>
          {i18n.translate('viewRewards')}
        </s-text>
      </s-grid>
    </s-box>
  );
}