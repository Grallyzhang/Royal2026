import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getCustomerAccountApiUrl } from './app-url.js';

export default async () => {
  render(<OrderPoint />, document.body);
};

function OrderPoint() {
  const { i18n, extension } = shopify;
  const [points, setPoints] = useState(null);

  // appMetafields are not natively exposed in the order-index target's standard API yet.
  // We will directly rely on GraphQL and the backend API fetch.
  
  useEffect(() => {
    let cancelled = false;
    const fetchPoints = async () => {
      try {
        console.log('[OrderPoint] Starting fetchPoints...');
        const query = {
          query: `query { 
            customer { 
              id
              metafield(namespace: "$app", key: "loyalty_points") { 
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
        console.log('[OrderPoint] GraphQL Result:', result);
        const customerId = result?.data?.customer?.id;
        
        // Always try to get the freshest data from Prisma via our backend
        if (customerId) {
           const numericId = customerId.split('/').pop();
           console.log('[OrderPoint] Fetching from Prisma API for customer ID:', numericId);
           try {
             const token = await shopify.sessionToken.get();
             const apiRes = await fetch(getCustomerAccountApiUrl(`/api/customer/${numericId}/points`), {
               method: 'POST',
               headers: {
                 'Content-Type': 'application/json',
                 'Authorization': `Bearer ${token}`
               },
               body: JSON.stringify({})
             });
             
             console.log('[OrderPoint] Prisma API Response Status:', apiRes.status);
             if (apiRes.ok) {
               const data = await apiRes.json();
               console.log('[OrderPoint] Prisma API Data:', data);
               if (!cancelled && data.points !== undefined) {
                 console.log('[OrderPoint] Setting points from Prisma:', data.points);
                 setPoints(data.points);
                 return; // Successfully got fresh data
               }
             } else {
               console.error('[OrderPoint] Prisma API failed:', await apiRes.text());
             }
           } catch (e) {
             console.error('[OrderPoint] Failed to fetch from Prisma API', e);
           }
        }
        
        // Fallback to GraphQL result if API fails
        if (!cancelled) {
          const value = result?.data?.customer?.metafield?.value;
          console.log('[OrderPoint] Falling back to GraphQL Metafield value:', value);
          let currentPoints = value ? parseInt(value, 10) : null;
          if (currentPoints !== null) {
            setPoints(currentPoints);
          } else {
            setPoints(0);
          }
        }
      } catch (error) {
        console.error('Error fetching points:', error);
        if (!cancelled) {
          setPoints(0);
        }
      }
    };

    fetchPoints();
    
    // Optional: Poll every 15 seconds as suggested by the guide to ensure it's always fresh
    const timer = setInterval(fetchPoints, 15000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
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
              : i18n.translate('orderPoint.loading')}
          </s-text>
          <s-text color="subdued">
            {i18n.translate('orderPoint.description')}
          </s-text>
        </s-stack>
        
        <s-button href="shopify:customer-account/profile">
          {i18n.translate('orderPoint.goToRoyaltyPage')}
        </s-button>
      </s-grid>
    </s-box>
  );
}
