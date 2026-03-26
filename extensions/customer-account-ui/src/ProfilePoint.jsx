import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect } from 'preact/hooks';

export default async () => {
  render(<ProfileLoyalty />, document.body);
};

function Card(props) {
  return (
    <s-box padding="base" border="base" borderRadius="base" background="base">
      {props.children}
    </s-box>
  );
}

function SectionTitle(props) {
  return (
    <s-text type="strong">{props.children}</s-text>
  );
}

function RewardItem({ title, points, pointsName, code }) {
  const [showCode, setShowCode] = useState(false);
  
  return (
    <Card>
      <s-grid gridTemplateColumns="1fr auto" alignContent="center">
        <s-stack direction="block" gap="none">
          <s-text type="strong">{title}</s-text>
          <s-text color="subdued">{points} {pointsName}</s-text>
        </s-stack>
        {code ? (
          <s-button onClick={() => setShowCode(!showCode)}>
            {showCode ? 'Hide' : 'Redeem'}
          </s-button>
        ) : (
          <s-text></s-text>
        )}
      </s-grid>
      {showCode && code && (
        <s-box paddingBlockStart="base">
          <s-text color="subdued">Discount Code:</s-text>
          <s-grid gridTemplateColumns="1fr auto" alignContent="center" gap="base">
            <s-text type="strong">{code}</s-text>
            <s-clipboard-item text={code} />
          </s-grid>
        </s-box>
      )}
    </Card>
  );
}

function EarnItem({ title, subtitle, action = null, actionUrl = null, completed = false }) {
  return (
    <Card>
      <s-grid gridTemplateColumns="1fr auto" alignContent="center">
        <s-stack direction="block" gap="none">
          <s-text type="strong">{title}</s-text>
          <s-text color="subdued">{subtitle}</s-text>
        </s-stack>
        {completed ? (
          <s-text type="strong">✓</s-text>
        ) : action ? (
          <s-button href={actionUrl || '#'}>{action}</s-button>
        ) : (
          <s-text></s-text>
        )}
      </s-grid>
    </Card>
  );
}

function TierItem({ name, image, note = null, benefit = null }) {
  return (
    <Card>
      <s-stack direction="block" gap="base">
        <s-grid gridTemplateColumns="auto 1fr" alignContent="center" gap="base">
          <s-image src={image} sizes="32px" />
          <s-text type="strong">{name}</s-text>
        </s-grid>
        {note ? <s-text color="subdued">{note}</s-text> : <s-text></s-text>}
        {benefit ? <s-text>• {benefit}</s-text> : <s-text></s-text>}
      </s-stack>
    </Card>
  );
}

function ProfileLoyalty() {
  const [referralUrl, setReferralUrl] = useState('...');
  const [activities, setActivities] = useState([]);
  const [points, setPoints] = useState(null);
  const [currentTier, setCurrentTier] = useState('...');
  const [nextTier, setNextTier] = useState('...');
  const [pointsToNextTier, setPointsToNextTier] = useState(0);
  const [progressValue, setProgressValue] = useState(0);
  const [currentBenefit, setCurrentBenefit] = useState('');
  const [tierIcon, setTierIcon] = useState('https://cdn.shopify.com/s/files/1/0567/3821/8156/files/tier-icon-0_80x80.png');
  const [allTiers, setAllTiers] = useState([]);
  const [waysToEarn, setWaysToEarn] = useState([]);
  const [waysToRedeem, setWaysToRedeem] = useState([]);
  const [pointsName, setPointsName] = useState('Points');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const query = {
          query: `query { 
            customer { 
              id
              metafield(namespace: "loyalty", key: "points") { 
                value 
              }
              activityMetafield: metafield(namespace: "loyalty", key: "activity") {
                value
              }
            } 
            shop {
              primaryDomain {
                url
              }
              vipTiers: metafield(namespace: "loyalty", key: "vip_tiers") {
                value
              }
              waysToEarn: metafield(namespace: "loyalty", key: "ways_to_earn") {
                value
              }
              waysToRedeem: metafield(namespace: "loyalty", key: "ways_to_redeem") {
                value
              }
              pointsName: metafield(namespace: "loyalty", key: "points_name") {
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
        console.log("GraphQL Response:", JSON.stringify(result, null, 2));
        
        const customerData = result?.data?.customer;
        const shopData = result?.data?.shop;

        if (customerData?.id && shopData?.primaryDomain?.url) {
          const numericId = customerData.id.split('/').pop();
          setReferralUrl(`${shopData.primaryDomain.url}?ref=${numericId}`);
        }

        const value = customerData?.metafield?.value;
        const currentPoints = value ? parseInt(value, 10) : 0;
        setPoints(currentPoints);
        console.log("Current Points:", currentPoints);

        const activityValue = customerData?.activityMetafield?.value;
        if (activityValue) {
          try {
            setActivities(JSON.parse(activityValue));
          } catch (e) {
            console.error('Error parsing activity:', e);
          }
        } else if (customerData?.id) {
           // Fallback to fetching from API if metafield is missing
           try {
             const numericId = customerData.id.split('/').pop();
             const apiRes = await fetch(`https://frqq.zeabur.app/api/activity/${numericId}`);
             if (apiRes.ok) {
               const data = await apiRes.json();
               if (data.transactions) setActivities(data.transactions);
             }
           } catch (e) {}
        }
 
        const shopTiersValue = shopData?.vipTiers?.value;
        let tiers = [];
        if (shopTiersValue) {
          try {
            tiers = JSON.parse(shopTiersValue);
            // Ensure tiers are sorted by threshold
            tiers.sort((a, b) => a.threshold - b.threshold);
          } catch (e) {
            console.error('Error parsing shop tiers:', e);
          }
        }
        console.log("Parsed Tiers:", tiers);

         if (shopData?.pointsName?.value) {
           setPointsName(shopData.pointsName.value);
         }

        if (shopData?.waysToEarn?.value) {
          try {
            setWaysToEarn(JSON.parse(shopData.waysToEarn.value));
            console.log("Parsed Ways to Earn:", JSON.parse(shopData.waysToEarn.value));
          } catch (e) {
            console.error('Error parsing ways to earn:', e);
          }
        }

        if (shopData?.waysToRedeem?.value) {
          try {
            setWaysToRedeem(JSON.parse(shopData.waysToRedeem.value));
            console.log("Parsed Ways to Redeem:", JSON.parse(shopData.waysToRedeem.value));
          } catch (e) {
            console.error('Error parsing ways to redeem:', e);
          }
        }

        if (tiers.length > 0) {
          setAllTiers(tiers);
          
          let activeTier = tiers[0];
          let nextLevelTier = null;

          for (let i = 0; i < tiers.length; i++) {
            if (currentPoints >= tiers[i].threshold) {
              activeTier = tiers[i];
              if (i + 1 < tiers.length) {
                nextLevelTier = tiers[i + 1];
              } else {
                nextLevelTier = null;
              }
            } else {
              break;
            }
          }

          setCurrentTier(activeTier.name);
          // Try to get the first benefit title or a default string
          const benefitText = activeTier.benefits && activeTier.benefits.length > 0 
            ? (activeTier.benefits[0].title || activeTier.benefits[0] || 'Exclusive Rewards')
            : 'Exclusive Rewards';
          setCurrentBenefit(benefitText);
          setTierIcon(activeTier.icon && activeTier.icon !== 'default' 
            ? activeTier.icon 
            : 'https://cdn.shopify.com/s/files/1/0567/3821/8156/files/tier-icon-0_80x80.png');

          if (nextLevelTier) {
            setNextTier(nextLevelTier.name);
            const pointsNeeded = nextLevelTier.threshold - currentPoints;
            setPointsToNextTier(pointsNeeded);
            
            const previousThreshold = activeTier.threshold;
            const tierRange = nextLevelTier.threshold - previousThreshold;
            const pointsInCurrentTier = currentPoints - previousThreshold;
            const progress = Math.min(100, Math.max(0, (pointsInCurrentTier / tierRange) * 100));
            setProgressValue(progress);
          } else {
            setProgressValue(100);
          }
        }

      } catch (error) {
        console.error('Error fetching data:', error);
        setPoints(0);
      }
    };

    fetchData();
  }, []);

  return (
    <s-stack direction="block" gap="base">
      <s-grid gridTemplateColumns="minmax(0, 1fr) minmax(0, 1fr)" gap="base">
        <Card>
          <s-stack direction="block" gap="base">
            <SectionTitle>Welcome back ,</SectionTitle>
            <s-grid gridTemplateColumns="auto 1fr" alignContent="center" gap="small">
              <s-text color="subdued">You have</s-text>
              <s-text type="strong">{points !== null ? points : '...'} points</s-text>
            </s-grid>
            <s-text>Earn points and redeem them for discounts</s-text>
          </s-stack>
        </Card>
        <Card>
          <s-stack direction="block" gap="base">
            <SectionTitle>VIP Tiers</SectionTitle>
            <s-grid gridTemplateColumns="auto 1fr" alignContent="center" gap="base">
              <s-image src={tierIcon} />
              <s-stack direction="block" gap="none">
                <s-grid gridTemplateColumns="1fr auto" alignContent="center">
                  <s-text color="subdued">Current Tier</s-text>
                  <s-text color="subdued">Benefits</s-text>
                </s-grid>
                <s-grid gridTemplateColumns="1fr auto" alignContent="center">
                  <s-text type="strong">{currentTier}</s-text>
                  <s-text type="strong">{currentBenefit}</s-text>
                </s-grid>
                {progressValue < 100 && (
                  <s-stack direction="block" gap="small" paddingBlockStart="small">
                    <s-text color="subdued">Earn {pointsToNextTier} points to reach {nextTier}</s-text>
                    <s-progress value={progressValue} max={100} tone="auto" accessibility-label={`${progressValue}% complete`} />
                  </s-stack>
                )}
              </s-stack>
            </s-grid>
          </s-stack>
        </Card>
      </s-grid>

      <s-grid gridTemplateColumns="minmax(0, 1fr) minmax(0, 1fr)" gap="base">
        <Card>
          <s-stack direction="block" gap="base">
            <SectionTitle>Refer a friend</SectionTitle>
            <s-text>Share your referral link with your friends and earn rewards when they make a purchase.</s-text>
            <s-box padding="base" border="base" borderRadius="base" background="transparent">
              <s-text>{referralUrl}</s-text>
            </s-box>
            <s-clipboard-item text={referralUrl} />
          </s-stack>
        </Card>
        <Card>
          <s-stack direction="block" gap="base">
            <SectionTitle>Activity</SectionTitle>
            <s-stack direction="block" gap="base">
              {activities.length > 0 ? (
                activities.map((act, index) => {
                  const isTier = act.type === 'TIER_UPGRADE';
                  const title = isTier ? 'VIP tier achieved' : (act.description || (act.type === 'EARN' ? 'Earn points' : 'Redeem rewards'));
                  const rightText = isTier ? act.description : `${act.amount > 0 ? '+' : ''}${act.amount} points`;
                  
                  const d = new Date(act.createdAt);
                  const dateStr = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`;

                  return (
                    <s-box key={act.id}>
                      <s-grid gridTemplateColumns="1fr auto" alignContent="center">
                        <s-stack direction="block" gap="none">
                          <s-text type="strong">{title}</s-text>
                          <s-text color="subdued">{dateStr}</s-text>
                        </s-stack>
                        {isTier ? (
                          <s-text>{rightText}</s-text>
                        ) : (
                          <s-text type="strong">{rightText}</s-text>
                        )}
                      </s-grid>
                      {index < activities.length - 1 && (
                        <s-box paddingBlockStart="base">
                          <s-divider />
                        </s-box>
                      )}
                    </s-box>
                  );
                })
              ) : (
                <s-text color="subdued">No recent activity.</s-text>
              )}
            </s-stack>
          </s-stack>
        </Card>
      </s-grid>

      <Card>
        <s-stack direction="block" gap="base">
          <SectionTitle>Redeem rewards</SectionTitle>
          {waysToRedeem.length > 0 ? (
            <s-grid gridTemplateColumns="minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)" gap="base">
              {waysToRedeem.map((rule, idx) => (
                <RewardItem 
                  key={idx}
                  title={rule.title} 
                  points={rule.pointsCost} 
                  pointsName={pointsName}
                  code={rule.discount_code} 
                />
              ))}
            </s-grid>
          ) : (
            <s-text color="subdued">No redemption rules configured.</s-text>
          )}
        </s-stack>
      </Card>

      <Card>
        <s-stack direction="block" gap="base">
          <SectionTitle>Earn points</SectionTitle>
          {waysToEarn.length > 0 ? (
            <s-grid gridTemplateColumns="minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)" gap="base">
              {waysToEarn.map((rule, idx) => {
                let ruleDesc = `${rule.points} ${pointsName}`;
                let actionLabel = 'Earn';
                let actionUrl = rule.action_url || '#';

                if (rule.type === 'PLACE_ORDER') {
                  if (rule.settings?.rewardType === 'percentage') {
                    ruleDesc = `Earn ${rule.points} ${pointsName} for every $1.00 spent`;
                  } else {
                    ruleDesc = `Earn ${rule.points} ${pointsName} for every order`;
                  }
                  actionLabel = 'Keep Shopping';
                  actionUrl = rule.settings?.redirectUrl || '/';
                } else if (rule.type === 'SIGN_UP') {
                  actionLabel = 'Join now';
                } else if (rule.type === 'FOLLOW_X') {
                  actionLabel = 'Follow';
                  actionUrl = `https://x.com/${rule.settings?.username || ''}`;
                } else if (rule.type === 'FOLLOW_INSTAGRAM') {
                  actionLabel = 'Follow';
                  actionUrl = `https://www.instagram.com/${rule.settings?.username || ''}`;
                } else if (rule.type === 'FOLLOW_TIKTOK') {
                  actionLabel = 'Follow';
                  actionUrl = `https://www.tiktok.com/@${rule.settings?.username || ''}`;
                } else if (rule.type === 'LIKE_FACEBOOK') {
                  actionLabel = 'Like';
                  actionUrl = `https://www.facebook.com/${rule.settings?.pageName || ''}`;
                } else if (rule.type === 'SHARE_FACEBOOK') {
                  actionLabel = 'Share';
                  actionUrl = `https://www.facebook.com/sharer/sharer.php?u=${rule.settings?.url || ''}`;
                } else if (rule.type === 'SHARE_X') {
                  actionLabel = 'Share';
                  actionUrl = `https://twitter.com/intent/tweet?url=${rule.settings?.url || ''}&text=${rule.settings?.message || ''}`;
                } else if (rule.type === 'VISIT_LINK') {
                  actionLabel = 'Visit';
                  actionUrl = rule.settings?.url || '#';
                } else if (rule.type === 'SUBSCRIBE_NEWSLETTER') {
                  actionLabel = 'Subscribe';
                } else if (rule.type === 'BIRTHDAY') {
                  actionLabel = 'Set now';
                }

                // Check if user has already completed this action (based on activity history)
                // For a real app, this might need a more robust check against backend state.
                // We'll approximate by checking if there's an EARN activity with matching title/points.
                const isCompleted = activities.some(act => act.type === 'EARN' && act.description === rule.title);

                return (
                  <EarnItem 
                    key={idx}
                    title={rule.title} 
                    subtitle={ruleDesc} 
                    action={actionLabel}
                    actionUrl={actionUrl}
                    completed={isCompleted}
                  />
                );
              })}
            </s-grid>
          ) : (
            <s-text color="subdued">No earning rules configured.</s-text>
          )}
        </s-stack>
      </Card>

      <Card>
        <s-stack direction="block" gap="base">
          <SectionTitle>Tiers</SectionTitle>
          {allTiers.length > 0 ? (
            <s-grid gridTemplateColumns="minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)" gap="base">
              {allTiers.map((tier) => {
                const benefitText = tier.benefits && tier.benefits.length > 0 
                  ? (tier.benefits[0].title || tier.benefits[0] || 'Exclusive Rewards')
                  : 'Exclusive Rewards';
                  
                return (
                  <TierItem
                    key={tier.name}
                    name={tier.name}
                    image={tier.icon && tier.icon !== 'default' ? tier.icon : 'https://cdn.shopify.com/s/files/1/0567/3821/8156/files/tier-icon-0_80x80.png'}
                    note={tier.description ? tier.description : (tier.threshold > 0 ? `Earn ${tier.threshold} ${pointsName}` : 'Base Tier')}
                    benefit={benefitText}
                  />
                );
              })}
            </s-grid>
          ) : (
            <s-text>Loading tiers...</s-text>
          )}
        </s-stack>
      </Card>
    </s-stack>
  );
}


