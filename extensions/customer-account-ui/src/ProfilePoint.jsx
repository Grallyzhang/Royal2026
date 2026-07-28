import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getCustomerAccountApiUrl } from './app-url.js';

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
  const { i18n } = shopify;
  
  return (
    <Card>
      <s-grid gridTemplateColumns="1fr auto" alignContent="center">
        <s-stack direction="block" gap="none">
          <s-text type="strong">{title}</s-text>
          <s-text color="subdued">{points} {pointsName}</s-text>
        </s-stack>
        {code ? (
          <s-button onClick={() => setShowCode(!showCode)}>
            {showCode ? i18n.translate('profilePoint.hide') : i18n.translate('profilePoint.redeem')}
          </s-button>
        ) : (
          <s-text></s-text>
        )}
      </s-grid>
      {showCode && code && (
        <s-box paddingBlockStart="base">
          <s-text color="subdued">{i18n.translate('profilePoint.discountCode')}</s-text>
          <s-grid gridTemplateColumns="1fr auto" alignContent="center" gap="base">
            <s-text type="strong">{code}</s-text>
            <s-clipboard-item value={code} id={`code-${code}`} />
          </s-grid>
        </s-box>
      )}
    </Card>
  );
}

function EarnItem({ title, subtitle, action = null, actionUrl = null, completed = false, onAction = null }) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleClick = async (e) => {
    if (onAction) {
      if (actionUrl && actionUrl !== '#') {
        // We will not prevent default, so the link still opens.
        // We just run the background action.
        setIsProcessing(true);
        onAction().finally(() => setIsProcessing(false));
      } else {
        e.preventDefault();
        setIsProcessing(true);
        await onAction();
        setIsProcessing(false);
      }
    }
  };

  return (
    <Card>
      <s-grid gridTemplateColumns="1fr auto" alignContent="center">
        <s-stack direction="block" gap="none">
          <s-text type="strong">{title}</s-text>
          <s-text color="subdued">{subtitle}</s-text>
        </s-stack>
        {completed ? (
          <s-text color="subdued">✓</s-text>
        ) : action ? (
          <s-button 
            href={actionUrl || '#'} 
            onClick={onAction ? handleClick : undefined}
            disabled={isProcessing}
            loading={isProcessing}
          >
            {action}
          </s-button>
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
  const { i18n } = shopify;
  const [referralUrl, setReferralUrl] = useState('...');
  const [activities, setActivities] = useState([]);
  const [points, setPoints] = useState(null);
  const [lifetimePoints, setLifetimePoints] = useState(null);
  const [birthday, setBirthday] = useState(null);
  const [customerId, setCustomerId] = useState(null);
  const [isEditingBirthday, setIsEditingBirthday] = useState(false);
  const [birthdayInput, setBirthdayInput] = useState('');
  const [isSavingBirthday, setIsSavingBirthday] = useState(false);
  const [birthdayMessage, setBirthdayMessage] = useState('');
  const [birthdayError, setBirthdayError] = useState('');
  const [currentTier, setCurrentTier] = useState('...');
  const [nextTier, setNextTier] = useState('...');
  const [pointsToNextTier, setPointsToNextTier] = useState(0);
  // Shopify's <s-progress> component treats a value without max as 0-1, and with max as 0-max.
  // To avoid indeterminate states, we initialize with 0.
  const [progressValue, setProgressValue] = useState(0);
  const [currentBenefit, setCurrentBenefit] = useState('');
  const [tierIcon, setTierIcon] = useState('https://cdn.shopify.com/s/files/1/0567/3821/8156/files/tier-icon-0_80x80.png');
  const [allTiers, setAllTiers] = useState([]);
  const [pointsName, setPointsName] = useState('Points');
  const [appMetafields, setAppMetafields] = useState([]);

  useEffect(() => {
    // @ts-ignore
    if (shopify.appMetafields?.subscribe) {
      // @ts-ignore
      const unsubscribe = shopify.appMetafields.subscribe((newMetafields) => {
        setAppMetafields(newMetafields);
      });
      return unsubscribe;
    }
  }, []);

  // 解析并设置全局规则（这些原本放在 GraphQL 里会因为越权导致整个请求失败）
  useEffect(() => {
    // UI extensions do not support window.console directly in the same way, but console.log should work in dev console.
    console.log('[ProfilePoint] appMetafields updated, length:', appMetafields.length);
    console.log('[ProfilePoint] raw appMetafields data:', appMetafields);
    
    try {
      const getMetafield = (ns, key) => {
        const match = appMetafields.find(m => m.metafield.namespace === ns && m.metafield.key === key);
        if (match) console.log(`[ProfilePoint] Found metafield ${ns}.${key}:`, match.metafield.value);
        return match?.metafield.value;
      };
      
      const tiersVal = getMetafield("loyalty", "vip_tiers") || getMetafield("$app", "loyalty_tier");
      if (tiersVal) {
        const parsedTiers = JSON.parse(tiersVal);
        parsedTiers.sort((a, b) => a.threshold - b.threshold);
        setAllTiers(parsedTiers);
      }

      const pointsNameVal = getMetafield("loyalty", "points_name");
      if (pointsNameVal) setPointsName(pointsNameVal);
      
    } catch (e) {
      console.error('[ProfilePoint] Error parsing shop metafields from appMetafields:', e);
    }
  }, [appMetafields]);

  // ==========================================
  // STEP 2: Tier 进度计算逻辑
  // ==========================================
  // Tier calculation logic
  useEffect(() => {
    console.log('================= TIER CALCULATION START =================');
    console.log('[Tier Calc] lifetimePoints:', lifetimePoints, '| currentTier from DB:', currentTier);
    console.log('[Tier Calc] allTiers raw data:', allTiers);
    
    // Default values if data is not ready
    if (lifetimePoints === null || allTiers.length === 0) {
      console.log('[Tier Calc] Data not ready. Setting progress to 0.');
      setProgressValue(0);
      return;
    }

    let current = null;
    let next = null;

    const dbTierIndex = allTiers.findIndex(t => t.name === currentTier);
    console.log('[Tier Calc] dbTierIndex found:', dbTierIndex);
    
    if (dbTierIndex !== -1) {
      current = allTiers[dbTierIndex];
      next = allTiers[dbTierIndex + 1] || null;
    } else {
      for (let i = 0; i < allTiers.length; i++) {
        if (lifetimePoints >= allTiers[i].threshold) {
          current = allTiers[i];
          next = allTiers[i + 1] || null;
        } else if (!current) {
          next = allTiers[i];
          break;
        }
      }
    }

    console.log('[Tier Calc] Final matching -> current:', current?.name, '(threshold:', current?.threshold, ') | next:', next?.name, '(threshold:', next?.threshold, ')');

    if (!current && next) {
      console.log('[Tier Calc] Case 1: No current tier, working towards first tier.');
      setCurrentTier('-');
      setNextTier(next.name);
      
      const needed = next.threshold - lifetimePoints;
      const progress = lifetimePoints / next.threshold;
      
      console.log('[Tier Calc] Points needed:', needed, '| Progress (0-1):', progress);
      setPointsToNextTier(needed);
      setProgressValue(Math.min(1, Math.max(0, progress)) || 0);
      setCurrentBenefit(i18n.translate('profilePoint.unlockExclusiveRewards') || 'Unlock exclusive rewards');
    } else if (current) {
      console.log('[Tier Calc] Case 2: Has current tier.');
      setCurrentTier(current.name);
      const benefitText = current.benefits && current.benefits.length > 0 
        ? (current.benefits[0].title || current.benefits[0] || i18n.translate('profilePoint.exclusiveRewards') || 'Exclusive Rewards')
        : (i18n.translate('profilePoint.exclusiveRewards') || 'Exclusive Rewards');
      setCurrentBenefit(benefitText);

      if (next) {
        console.log('[Tier Calc] Case 2a: Has next tier to reach.');
        setNextTier(next.name);
        
        // 关键修复：还差多少分 = 下一级的门槛 - 用户的 lifetimePoints
        const needed = next.threshold - lifetimePoints;
        
        // 改为绝对进度计算：直接用总分除以下一级的门槛
        // 这样在 500/1000 的情况下，进度条会显示 50% 而不是相对的 0%
        let progress = 0;
        if (next.threshold > 0) {
           progress = lifetimePoints / next.threshold;
        }
        
        console.log('[Tier Calc] Points needed:', next.threshold, '-', lifetimePoints, '=', needed);
        console.log('[Tier Calc] Progress calc (absolute):', lifetimePoints, '/', next.threshold, '=', progress);
        
        setPointsToNextTier(needed);
        // 如果 progress 算出来是不合法的（比如负数或者超过1），就强制限制在 0-1 之间
        setProgressValue(Math.min(1, Math.max(0, progress)) || 0);
      } else {
        console.log('[Tier Calc] Case 2b: Highest tier reached.');
        setNextTier('-');
        setPointsToNextTier(0);
        setProgressValue(1);
      }
    }
    console.log('================= TIER CALCULATION END =================');
  }, [lifetimePoints, currentTier, allTiers]);

  // ==========================================
  // STEP 3: 实时拉取个人积分与活动数据以及全局规则
  // ==========================================
  // Fallback logic for points if appMetafield is empty
  useEffect(() => {

    let cancelled = false;
    const fetchData = async () => {
      try {
        // 精简的 GraphQL 查询，只拿最安全的 customer 信息，绝不请求 shop，防止因权限问题导致整个请求崩溃
        const query = {
          query: `query { 
            customer { 
              id
              metafield(namespace: "$app", key: "loyalty_points") { 
                value 
              }
              birthdayMetafield: metafield(namespace: "$app", key: "birthday") {
                value
              }
              activityMetafield: metafield(namespace: "loyalty", key: "activity") {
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
        console.log('[ProfilePoint] GraphQL Result:', result);
        
        // 增加更安全的防御性判断，防止解构报错
        const customerData = result?.data?.customer || {};

        let pointsSetFromPrisma = false;
        let birthdaySetFromPrisma = false;
        let tierSetFromPrisma = false;

        // Fetch Global Rules from our Prisma Backend
        try {
          console.log('[ProfilePoint] Fetching global rules from Prisma API...');
          const shopUrl = shopify.extension?.shopUrl || 'grallytec.myshopify.com';
          
          // Add session token to API rules fetch
          let tokenStr = '';
          try {
             tokenStr = await shopify.sessionToken.get();
          } catch(e) {}

          const rulesRes = await fetch(getCustomerAccountApiUrl(`/api/rules?shop=${encodeURIComponent(shopUrl)}`), {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              ...(tokenStr ? { 'Authorization': `Bearer ${tokenStr}` } : {})
            }
          });
          if (rulesRes.ok) {
            const rulesData = await rulesRes.json();
            console.log('[ProfilePoint] Global rules fetched:', rulesData);
            
            if (!cancelled) {
              if (rulesData.tiers) {
                const parsedTiers = typeof rulesData.tiers === 'string' ? JSON.parse(rulesData.tiers) : rulesData.tiers;
                parsedTiers.sort((a, b) => a.threshold - b.threshold);
                setAllTiers(parsedTiers);
              }
              if (rulesData.pointsName) {
                setPointsName(rulesData.pointsName);
              }
            }
          }
        } catch (e) {
          console.error('[ProfilePoint] Failed to fetch global rules from Prisma:', e);
        }

        if (customerData?.id) {
          // Sometimes id might be 'gid://shopify/Customer/12345' or just '12345'
          const numericId = String(customerData.id).split('/').pop();
          setCustomerId(numericId);
          
          // 从 extension 全局对象中获取 shop domain 用于推荐链接
          const shopUrl = shopify.extension?.shopUrl || 'https://grallytec.myshopify.com';
          setReferralUrl(`${shopUrl}?ref=${numericId}`);

          // Always try to fetch the absolute latest points/birthday from the API in background
          try {
            console.log('[ProfilePoint] Fetching from Prisma API for customer ID:', numericId);
            const token = await shopify.sessionToken.get();
            const apiRes = await fetch(getCustomerAccountApiUrl(`/api/customer/${numericId}/points`), {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({})
            });
            console.log('[ProfilePoint] Prisma API Response Status:', apiRes.status);
            if (apiRes.ok) {
              const data = await apiRes.json();
              console.log('[ProfilePoint] Prisma API Data:', data);
              if (!cancelled && data.points !== undefined) {
                console.log('[ProfilePoint] Setting points from Prisma:', data.points);
                setPoints(data.points);
                pointsSetFromPrisma = true;
              }
              if (!cancelled && data.lifetimePoints !== undefined) {
                console.log('[ProfilePoint] Setting lifetimePoints from Prisma:', data.lifetimePoints);
                setLifetimePoints(data.lifetimePoints);
              }
              if (!cancelled && data.birthday) {
                setBirthday(data.birthday);
                birthdaySetFromPrisma = true;
              }
              if (!cancelled && data.tier) {
                console.log('[ProfilePoint] Setting tier directly from Prisma customer record:', data.tier);
                setCurrentTier(data.tier);
                tierSetFromPrisma = true;
              }
            } else {
              console.error('[ProfilePoint] Prisma API failed:', await apiRes.text());
            }
          } catch (e) {
            console.error('[ProfilePoint] Failed to fetch from Prisma API', e);
          }

          // Fallback logic for birthday if Prisma fails
          if (!cancelled && !birthdaySetFromPrisma) {
             const bdayValue = customerData?.birthdayMetafield?.value;
             if (bdayValue) {
               setBirthday(bdayValue);
             }
          }
        } else {
          console.warn('[ProfilePoint] Missing customerData.id');
        }

        // Only fallback to GraphQL if Prisma failed and we didn't cancel
        if (!cancelled && !pointsSetFromPrisma) {
          const value = customerData?.metafield?.value;
          console.log('[ProfilePoint] Falling back to GraphQL Metafield value:', value);
          let currentPoints = value ? parseInt(value, 10) : null;
          if (currentPoints !== null) {
            setPoints(currentPoints);
          } else {
            setPoints(0);
          }
        }

        // 增加兜底逻辑：即使没有拿到 customerData.id，如果之前有 appPoints 缓存，也尝试展示
        if (!cancelled && !pointsSetFromPrisma && customerData?.metafield?.value === undefined) {
           console.log('[ProfilePoint] Complete fallback for zero state');
           setPoints(0);
        }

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
             const apiRes = await fetch(getCustomerAccountApiUrl(`/api/activity/${numericId}`));
             if (apiRes.ok) {
               const data = await apiRes.json();
               if (data.transactions) setActivities(data.transactions);
             }
           } catch (e) {}
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        if (!cancelled) setPoints(0);
      }
    };

    fetchData();
    
    // Optional: Poll every 15 seconds to ensure profile points and activities are fresh
    const timer = setInterval(fetchData, 15000);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const handleBirthdayInput = (event) => {
    const target = event.target;
    if (!target) return;
    setBirthdayInput(target.value);
  };

  const handleSetBirthday = async () => {
    if (!birthdayInput) return;
    
    if (!customerId) {
      setBirthdayError(i18n.translate('profilePoint.customerIdNotFound') || 'Customer ID not found. Please refresh the page.');
      return;
    }

    // Simple format check (YYYY-MM-DD)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthdayInput)) {
      setBirthdayError(i18n.translate('profilePoint.birthdayFormatError') || 'Birthday format should be YYYY-MM-DD');
      return;
    }

    setIsSavingBirthday(true);
    setBirthdayMessage('');
    setBirthdayError('');
    
    try {
      const token = await shopify.sessionToken.get();
      const apiRes = await fetch(getCustomerAccountApiUrl(`/api/customer/${customerId}/birthday`), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ birthday: birthdayInput })
      });
      
      if (apiRes.ok) {
        setBirthday(birthdayInput);
        setIsEditingBirthday(false);
        setBirthdayMessage(i18n.translate('profilePoint.birthdaySaved') || 'Birthday saved');
      } else {
        const errData = await apiRes.json().catch(() => ({}));
        setBirthdayError(errData.error || i18n.translate('profilePoint.saveFailed') || 'Failed to save');
      }
    } catch (e) {
      console.error('Failed to set birthday', e);
      setBirthdayError(i18n.translate('profilePoint.saveError') || 'An error occurred while saving, please try again');
    } finally {
      setIsSavingBirthday(false);
    }
  };

  return (
    <s-stack direction="block" gap="base">
      <s-grid gridTemplateColumns="minmax(0, 1fr) minmax(0, 1fr)" gap="base">
          <Card>
            <s-stack direction="block" gap="base">
              <SectionTitle>{i18n.translate('profilePoint.welcomeBack')}</SectionTitle>
              <s-grid gridTemplateColumns="auto 1fr" alignContent="center" gap="small">
                <s-text color="subdued">{i18n.translate('profilePoint.youHave')}</s-text>
                <s-text type="strong">{points !== null ? points : '...'} {i18n.translate('profilePoint.points')}</s-text>
              </s-grid>
              <s-text>{i18n.translate('profilePoint.earnPointsSubtitle')}</s-text>
              
              <s-divider />
              <s-stack direction="block">
                <s-text type="strong">{i18n.translate('profilePoint.yourBirthday')}</s-text>
                {birthday ? (
                  <s-stack direction="block" gap="small">
                    <s-text>{birthday}</s-text>
                    {birthdayMessage && <s-text tone="success">{birthdayMessage}</s-text>}
                  </s-stack>
                ) : (
                  <s-stack direction="block">
                    <s-text color="subdued">{i18n.translate('profilePoint.birthdayOnceSet')}</s-text>
                    {isEditingBirthday ? (
                      <s-stack direction="block" gap="small-400">
                        <s-text-field 
                          label={i18n.translate('profilePoint.birthdayFormat') || "Birthday (YYYY-MM-DD)"}
                          value={birthdayInput}
                          onInput={handleBirthdayInput}
                          placeholder="1990-01-01"
                        />
                        <s-stack direction="inline" gap="base" alignItems="center">
                          <s-button variant="primary" loading={isSavingBirthday} onClick={() => { handleSetBirthday(); }}>
                            {i18n.translate('profilePoint.setButton')}
                          </s-button>
                          {birthdayMessage && <s-text tone="success">{birthdayMessage}</s-text>}
                          {birthdayError && <s-text tone="critical">{birthdayError}</s-text>}
                        </s-stack>
                      </s-stack>
                    ) : (
                      <s-stack direction="block" gap="small">
                        <s-button onClick={() => setIsEditingBirthday(true)}>{i18n.translate('profilePoint.setYourBirthday')}</s-button>
                        {birthdayMessage && <s-text tone="success">{birthdayMessage}</s-text>}
                      </s-stack>
                    )}
                  </s-stack>
                )}
              </s-stack>
            </s-stack>
          </Card>
        <Card>
          <s-stack direction="block" gap="base">
            <SectionTitle>{i18n.translate('profilePoint.vipTiers')}</SectionTitle>
            <s-grid gridTemplateColumns="1fr auto" alignContent="center" gap="base">
              <s-text color="subdued">{i18n.translate('profilePoint.currentTier')}</s-text>
              <s-text color="subdued">{i18n.translate('profilePoint.benefits')}</s-text>
            </s-grid>
            <s-grid gridTemplateColumns="1fr auto" alignContent="center" gap="base">
            <s-text type="strong">{currentTier}</s-text>
            <s-text type="strong">{currentBenefit}</s-text>
          </s-grid>

            <s-box paddingBlockStart="base">
              {nextTier !== '-' ? (
                <s-stack direction="block" gap="small">
                  <s-text color="subdued">
                    {i18n.translate('profilePoint.earnPointsToReach', { points: pointsToNextTier, tier: nextTier })}
                  </s-text>
                  <s-progress value={progressValue === 0 ? 0.001 : progressValue} tone="auto" accessibility-label={i18n.translate('profilePoint.progressComplete', { percent: Math.round(progressValue * 100) })} />
                </s-stack>
              ) : (
                <s-stack direction="block" gap="small">
                  <s-text color="subdued">
                    {i18n.translate('profilePoint.highestTierReached')}
                  </s-text>
                  <s-progress value={1} tone="auto" accessibility-label={i18n.translate('profilePoint.progressComplete', { percent: 100 })} />
                </s-stack>
              )}
            </s-box>
          </s-stack>
        </Card>
      </s-grid>

      <s-grid gridTemplateColumns="minmax(0, 1fr) minmax(0, 1fr)" gap="base">
        <Card>
          <s-stack direction="block" gap="base">
            <SectionTitle>{i18n.translate('profilePoint.referFriend')}</SectionTitle>
            <s-text>{i18n.translate('profilePoint.referFriendDesc')}</s-text>
            <s-grid gridTemplateColumns="1fr auto" alignContent="center" gap="base">
              <s-box padding="base" border="base" borderRadius="base" background="transparent">
                <s-text>{referralUrl}</s-text>
              </s-box>
              <s-clipboard-item value={referralUrl} id="referral-link" />
            </s-grid>
          </s-stack>
        </Card>
        <Card>
          <s-stack direction="block" gap="base">
            <SectionTitle>{i18n.translate('profilePoint.activity')}</SectionTitle>
            <s-stack direction="block" gap="base">
              {activities.length > 0 ? (
                activities.slice(0, 5).map((act, index) => {
                  const isTier = act.type === 'TIER_UPGRADE';
                  const title = isTier ? i18n.translate('profilePoint.vipTierAchieved') : (act.description || (act.type === 'EARN' ? i18n.translate('profilePoint.earnPoints') : i18n.translate('profilePoint.redeemRewards')));
                  const rightText = isTier ? act.description : (act.amount > 0 ? i18n.translate('profilePoint.earnedPointsText', { amount: act.amount }) : i18n.translate('profilePoint.spentPointsText', { amount: act.amount }));
                  
                  const d = new Date(act.createdAt);
                  const dateStr = new Intl.DateTimeFormat(i18n.locale || 'en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit'
                  }).format(d);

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
                <s-text color="subdued">{i18n.translate('profilePoint.noRecentActivity')}</s-text>
              )}
            </s-stack>
          </s-stack>
        </Card>
      </s-grid>
    </s-stack>
  );
}


