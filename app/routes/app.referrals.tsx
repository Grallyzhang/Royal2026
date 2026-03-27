import { useState, useCallback, useEffect } from "react";
import { data, useLoaderData, useSubmit, useNavigation } from "react-router";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  InlineStack,
  Button,
  ProgressBar,
  Select,
  RadioButton,
  Checkbox,
  Box,
  Modal,
  TextField,
  Divider,
} from "@shopify/polaris";
import { DeleteIcon, EditIcon } from "@shopify/polaris-icons";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export async function loader({ request }: { request: Request }) {
  const { session } = await authenticate.admin(request);
  const { shop } = session;

  const settings = await prisma.referralSetting.findUnique({
    where: { shop },
  });

  return data({ settings });
}

export async function action({ request }: { request: Request }) {
  const { session } = await authenticate.admin(request);
  const { shop } = session;
  const formData = await request.formData();

  const status = formData.get("status") as string;
  const accountStatus = formData.get("accountStatus") as string;
  
  const friendReward = formData.get("friendReward") as string;
  const referrerReward = formData.get("referrerReward") as string;
  
  const shareFacebook = formData.get("shareFacebook") === "true";
  const shareTwitter = formData.get("shareTwitter") === "true";
  const shareEmail = formData.get("shareEmail") === "true";
  const emailSubject = formData.get("emailSubject") as string;
  const shareMessage = formData.get("shareMessage") as string;

  await prisma.referralSetting.upsert({
    where: { shop },
    update: {
      status,
      accountStatus,
      friendReward: friendReward || null,
      referrerReward: referrerReward || null,
      shareFacebook,
      shareTwitter,
      shareEmail,
      emailSubject,
      shareMessage,
    },
    create: {
      shop,
      status,
      accountStatus,
      friendReward: friendReward || null,
      referrerReward: referrerReward || null,
      shareFacebook,
      shareTwitter,
      shareEmail,
      emailSubject,
      shareMessage,
    },
  });

  // Sync to Shopify Metafields so Storefront Liquid can read it
  const { admin } = await authenticate.admin(request);
  const shopResponse = await admin.graphql(`{ shop { id } }`);
  const shopData = await shopResponse.json();
  const shopId = shopData.data.shop.id;

  const referralSettingsJson = {
    status,
    friendReward: friendReward ? JSON.parse(friendReward) : null,
    referrerReward: referrerReward ? JSON.parse(referrerReward) : null,
  };

  await admin.graphql(
    `#graphql
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        userErrors { field message }
      }
    }`,
    {
      variables: {
        metafields: [
          {
            ownerId: shopId,
            namespace: "loyalty",
            key: "referral_setting",
            type: "json",
            value: JSON.stringify(referralSettingsJson),
          },
        ],
      },
    }
  );

  return data({ success: true });
}

export default function Referrals() {
  const { settings } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigation = useNavigation();
  const isLoading = navigation.state === "submitting";

  const [status, setStatus] = useState(settings?.status || "disabled");
  const [accountStatus, setAccountStatus] = useState(settings?.accountStatus || "without_account");
  
  // Rewards State
  const [friendReward, setFriendReward] = useState<any>(
    settings?.friendReward ? JSON.parse(settings.friendReward) : null
  );
  const [referrerReward, setReferrerReward] = useState<any>(
    settings?.referrerReward ? JSON.parse(settings.referrerReward) : null
  );

  // Social sharing options
  const [facebook, setFacebook] = useState(settings?.shareFacebook || false);
  const [twitter, setTwitter] = useState(settings?.shareTwitter || false);
  const [email, setEmail] = useState(settings?.shareEmail || false);
  const [emailSubject, setEmailSubject] = useState(settings?.emailSubject || "");
  const [shareMessage, setShareMessage] = useState(settings?.shareMessage || "");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRewardTarget, setEditingRewardTarget] = useState<"FRIEND" | "REFERRER" | null>(null);
  const [currentRewardType, setCurrentRewardType] = useState("AMOUNT_DISCOUNT");
  const [currentRewardValue, setCurrentRewardValue] = useState<any>({});

  const handleAddReward = (target: "FRIEND" | "REFERRER") => {
    setEditingRewardTarget(target);
    setCurrentRewardType("AMOUNT_DISCOUNT");
    setCurrentRewardValue({
      method: "ONE_TIME",
      expiryType: "NEVER",
      minOrderType: "NONE",
      combineProduct: false,
      combineOrder: false,
      combineShipping: false,
      appliesTo: "ALL"
    });
    setIsModalOpen(true);
  };

  const handleEditReward = (target: "FRIEND" | "REFERRER", type: string) => {
    setEditingRewardTarget(target);
    setCurrentRewardType(type);
    
    const existingReward = target === "FRIEND" ? friendReward : referrerReward;
    if (existingReward && existingReward.type === type) {
      setCurrentRewardValue(existingReward.value);
    } else {
      setCurrentRewardValue({
        method: "ONE_TIME",
        expiryType: "NEVER",
        minOrderType: "NONE",
        combineProduct: false,
        combineOrder: false,
        combineShipping: false,
        appliesTo: "ALL"
      });
    }

    setIsModalOpen(true);
  };

  const handleSaveReward = () => {
    const reward = { type: currentRewardType, value: currentRewardValue };
    if (editingRewardTarget === "FRIEND") {
      setFriendReward(reward);
    } else {
      setReferrerReward(reward);
    }
    setIsModalOpen(false);
  };

  const handleRemoveReward = (target: "FRIEND" | "REFERRER") => {
    if (target === "FRIEND") setFriendReward(null);
    else setReferrerReward(null);
  };

  const handleSave = () => {
    const formData = new FormData();
    formData.append("status", status);
    formData.append("accountStatus", accountStatus);
    formData.append("friendReward", friendReward ? JSON.stringify(friendReward) : "");
    formData.append("referrerReward", referrerReward ? JSON.stringify(referrerReward) : "");
    formData.append("shareFacebook", facebook.toString());
    formData.append("shareTwitter", twitter.toString());
    formData.append("shareEmail", email.toString());
    formData.append("emailSubject", emailSubject);
    formData.append("shareMessage", shareMessage);
    
    submit(formData, { method: "post" });
  };

  const renderRewardForm = () => {
    switch (currentRewardType) {
      case "AMOUNT_DISCOUNT":
      case "PERCENTAGE_OFF":
        const isPercentage = currentRewardType === "PERCENTAGE_OFF";
        return (
          <BlockStack gap="400">
             <Text as="h3" variant="headingSm">Method</Text>
             <BlockStack gap="200">
               <RadioButton
                 label="One-time discount code"
                 checked={currentRewardValue.method === "ONE_TIME"}
                 id="method_one_time"
                 name="method"
                 onChange={() => setCurrentRewardValue({ ...currentRewardValue, method: "ONE_TIME" })}
               />
               <RadioButton
                 label="Automatic discount"
                 checked={currentRewardValue.method === "AUTOMATIC"}
                 id="method_automatic"
                 name="method"
                 onChange={() => setCurrentRewardValue({ ...currentRewardValue, method: "AUTOMATIC" })}
               />
             </BlockStack>

             {currentRewardValue.method === "AUTOMATIC" && (
                <TextField
                  label="Automatic discount title"
                  value={currentRewardValue.title}
                  onChange={(val) => setCurrentRewardValue({ ...currentRewardValue, title: val })}
                  autoComplete="off"
                />
             )}
            
            {!isPercentage && currentRewardValue.method === "ONE_TIME" && (
                <TextField
                  label="Name"
                  value={currentRewardValue.name}
                  onChange={(val) => setCurrentRewardValue({ ...currentRewardValue, name: val })}
                  autoComplete="off"
                />
            )}

            <TextField
              label={isPercentage ? "Percentage" : "Customer gets X discount"}
              type="number"
              value={isPercentage ? currentRewardValue.percentage : currentRewardValue.amount}
              onChange={(val) => {
                 if(isPercentage) setCurrentRewardValue({ ...currentRewardValue, percentage: val });
                 else setCurrentRewardValue({ ...currentRewardValue, amount: val });
              }}
              autoComplete="off"
              prefix={!isPercentage ? "$" : undefined}
              suffix={isPercentage ? "%" : undefined}
            />

            <Text as="p" variant="bodyMd">Visible on storefront</Text>

            <Text as="h3" variant="headingSm">Minimum order value</Text>
            <BlockStack gap="200">
               <RadioButton
                 label="None"
                 checked={currentRewardValue.minOrderType === "NONE"}
                 id="min_order_none"
                 name="minOrderType"
                 onChange={() => setCurrentRewardValue({ ...currentRewardValue, minOrderType: "NONE", minOrderAmount: "" })}
               />
               <RadioButton
                 label="Set minimum amount"
                 checked={currentRewardValue.minOrderType === "SET_AMOUNT"}
                 id="min_order_amount"
                 name="minOrderType"
                 onChange={() => setCurrentRewardValue({ ...currentRewardValue, minOrderType: "SET_AMOUNT" })}
               />
               {currentRewardValue.minOrderType === "SET_AMOUNT" && (
                  <TextField
                    label="Minimum Amount"
                    labelHidden
                    type="number"
                    value={currentRewardValue.minOrderAmount}
                    onChange={(val) => setCurrentRewardValue({ ...currentRewardValue, minOrderAmount: val })}
                    autoComplete="off"
                    prefix="$"
                  />
               )}
             </BlockStack>

            {currentRewardValue.method === "ONE_TIME" && (
              <>
                <Text as="h3" variant="headingSm">Reward expiry</Text>
                <BlockStack gap="200">
                  <RadioButton
                    label="Never expire"
                    checked={currentRewardValue.expiryType === "NEVER"}
                    id="expiry_never"
                    name="expiryType"
                    onChange={() => setCurrentRewardValue({ ...currentRewardValue, expiryType: "NEVER", expiryDays: "" })}
                  />
                  <RadioButton
                    label="Expire after X days"
                    checked={currentRewardValue.expiryType === "DAYS"}
                    id="expiry_days"
                    name="expiryType"
                    onChange={() => setCurrentRewardValue({ ...currentRewardValue, expiryType: "DAYS" })}
                  />
                  {currentRewardValue.expiryType === "DAYS" && (
                      <TextField
                        label="Days"
                        labelHidden
                        type="number"
                        value={currentRewardValue.expiryDays}
                        onChange={(val) => setCurrentRewardValue({ ...currentRewardValue, expiryDays: val })}
                        autoComplete="off"
                        suffix="days"
                      />
                  )}
                </BlockStack>
              </>
            )}

             <Text as="h3" variant="headingSm">Combine with other discounts</Text>
             <BlockStack gap="200">
               <Checkbox
                 label="Product discount"
                 checked={currentRewardValue.combineProduct}
                 onChange={(newChecked) => setCurrentRewardValue({ ...currentRewardValue, combineProduct: newChecked })}
               />
               <Checkbox
                 label="Order discount"
                 checked={currentRewardValue.combineOrder}
                 onChange={(newChecked) => setCurrentRewardValue({ ...currentRewardValue, combineOrder: newChecked })}
               />
               <Checkbox
                 label="Free shipping"
                 checked={currentRewardValue.combineShipping}
                 onChange={(newChecked) => setCurrentRewardValue({ ...currentRewardValue, combineShipping: newChecked })}
               />
             </BlockStack>

             {currentRewardValue.method === "AUTOMATIC" && (
                <>
                   <Text as="h3" variant="headingSm">Applied to</Text>
                   <BlockStack gap="200">
                     <RadioButton
                       label="All Products"
                       checked={currentRewardValue.appliesTo === "ALL"}
                       id="applies_all"
                       name="appliesTo"
                       onChange={() => setCurrentRewardValue({ ...currentRewardValue, appliesTo: "ALL" })}
                     />
                     <RadioButton
                       label="Specific collections"
                       checked={currentRewardValue.appliesTo === "COLLECTIONS"}
                       id="applies_collections"
                       name="appliesTo"
                       onChange={() => setCurrentRewardValue({ ...currentRewardValue, appliesTo: "COLLECTIONS" })}
                     />
                   </BlockStack>
                </>
             )}

          </BlockStack>
        );
      case "FREE_SHIPPING":
        return (
          <TextField
            label="Maximum Shipping Amount (Optional)"
            type="number"
            value={currentRewardValue.maxAmount}
            onChange={(val) => setCurrentRewardValue({ ...currentRewardValue, maxAmount: val })}
            autoComplete="off"
            prefix="$"
            helpText="Leave blank for unlimited"
          />
        );
      case "BONUS_POINTS":
        return (
          <TextField
            label="Points Amount"
            type="number"
            value={currentRewardValue.points}
            onChange={(val) => setCurrentRewardValue({ ...currentRewardValue, points: val })}
            autoComplete="off"
          />
        );
      default:
        return null;
    }
  };

  const getRewardSummary = (reward: any) => {
    if (!reward) return "";
    const val = reward.value;
    switch (reward.type) {
      case "AMOUNT_DISCOUNT": return `$${val.amount} off (${val.method === "ONE_TIME" ? "One-time" : "Automatic"})`;
      case "PERCENTAGE_OFF": return `${val.percentage}% off (${val.method === "ONE_TIME" ? "One-time" : "Automatic"})`;
      case "FREE_SHIPPING": return `Free Shipping ${val.maxAmount ? `(up to $${val.maxAmount})` : ""}`;
      case "BONUS_POINTS": return `${val.points} Bonus Points`;
      default: return reward.type;
    }
  };

  return (
    <Page 
      title="Referrals"
      primaryAction={{
        content: "Save",
        onAction: handleSave,
        loading: isLoading,
      }}
    >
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
                <Button variant="primary" size="slim" tone="critical" onClick={handleSave}>
                  Next
                </Button>
              </InlineStack>
            </InlineStack>
            <ProgressBar progress={33} size="small" tone="highlight" />
          </BlockStack>
        </Card>

        <Layout>
          {/* Left Column */}
          <Layout.Section>
            <BlockStack gap="500">
              {/* Referred friend reward */}
              <Card>
                <BlockStack gap="400" align="center">
                  <Text as="h3" variant="headingSm">
                    Referred friend reward
                  </Text>
                  <Box paddingBlockStart="400" paddingBlockEnd="400" width="100%">
                    {friendReward ? (
                       <BlockStack gap="400" align="center" inlineAlign="center">
                          <Box background="bg-surface-secondary" padding="400" borderRadius="200" width="100%">
                            <InlineStack align="space-between" blockAlign="center">
                              <BlockStack gap="100">
                                <Text as="span" fontWeight="bold">{friendReward.type.replace(/_/g, " ")}</Text>
                                <Text as="span" variant="bodySm" tone="subdued">{getRewardSummary(friendReward)}</Text>
                              </BlockStack>
                              <InlineStack gap="200">
                                <Button 
                                  icon={EditIcon} 
                                  variant="plain" 
                                  onClick={() => handleEditReward("FRIEND", friendReward.type)} 
                                  accessibilityLabel="Edit reward"
                                />
                                <Button 
                                  icon={DeleteIcon} 
                                  variant="plain" 
                                  tone="critical" 
                                  onClick={() => handleRemoveReward("FRIEND")} 
                                  accessibilityLabel="Remove reward"
                                />
                              </InlineStack>
                            </InlineStack>
                          </Box>
                       </BlockStack>
                    ) : (
                      <BlockStack gap="400" align="center" inlineAlign="center">
                        <BlockStack gap="200" align="center" inlineAlign="center">
                          <Text as="h3" variant="headingSm" fontWeight="bold">
                            Add referred friend reward
                          </Text>
                          <Text as="p" variant="bodyMd" tone="subdued" alignment="center">
                            Set a reward for the referred friend which they'll get by using a referral link
                          </Text>
                        </BlockStack>
                        <Button onClick={() => handleAddReward("FRIEND")} variant="primary" tone="critical">
                           Add reward
                        </Button>
                      </BlockStack>
                    )}
                  </Box>
                </BlockStack>
              </Card>

              {/* Referrer reward */}
              <Card>
                <BlockStack gap="400" align="center">
                  <Text as="h3" variant="headingSm">
                    Referrer reward
                  </Text>
                  <Box paddingBlockStart="400" paddingBlockEnd="400" width="100%">
                    {referrerReward ? (
                       <BlockStack gap="400" align="center" inlineAlign="center">
                          <Box background="bg-surface-secondary" padding="400" borderRadius="200" width="100%">
                            <InlineStack align="space-between" blockAlign="center">
                              <BlockStack gap="100">
                                <Text as="span" fontWeight="bold">{referrerReward.type.replace(/_/g, " ")}</Text>
                                <Text as="span" variant="bodySm" tone="subdued">{getRewardSummary(referrerReward)}</Text>
                              </BlockStack>
                              <InlineStack gap="200">
                                <Button 
                                  icon={EditIcon} 
                                  variant="plain" 
                                  onClick={() => handleEditReward("REFERRER", referrerReward.type)} 
                                  accessibilityLabel="Edit reward"
                                />
                                <Button 
                                  icon={DeleteIcon} 
                                  variant="plain" 
                                  tone="critical" 
                                  onClick={() => handleRemoveReward("REFERRER")} 
                                  accessibilityLabel="Remove reward"
                                />
                              </InlineStack>
                            </InlineStack>
                          </Box>
                       </BlockStack>
                    ) : (
                      <BlockStack gap="400" align="center" inlineAlign="center">
                        <Text as="p" variant="bodyMd" tone="subdued" alignment="center">
                          Set a reward the customer will get once they successfully refer a friend
                        </Text>
                        <Button onClick={() => handleAddReward("REFERRER")} variant="primary" tone="critical">
                          Add reward
                        </Button>
                      </BlockStack>
                    )}
                  </Box>
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>

          {/* Right Column (Settings) */}
          <Layout.Section variant="oneThird">
            <BlockStack gap="500">
              {/* Status */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Status
                  </Text>
                  <Select
                    label="Status"
                    labelHidden
                    options={[{ label: "Disabled", value: "disabled" }, { label: "Enabled", value: "enabled" }]}
                    value={status}
                    onChange={setStatus}
                  />
                </BlockStack>
              </Card>

              {/* Referral customer account status */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Referral customer account status
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Referred friend can claim reward:
                  </Text>
                  <BlockStack gap="200">
                    <RadioButton
                      label="Without creating an account"
                      checked={accountStatus === "without_account"}
                      id="without_account"
                      name="accountStatus"
                      onChange={() => setAccountStatus("without_account")}
                    />
                    <RadioButton
                      label="With creating an account"
                      checked={accountStatus === "with_account"}
                      id="with_account"
                      name="accountStatus"
                      onChange={() => setAccountStatus("with_account")}
                    />
                  </BlockStack>
                </BlockStack>
              </Card>

              {/* Social sharing options */}
              <Card>
                <BlockStack gap="400">
                  <Text as="h3" variant="headingSm">
                    Social sharing options
                  </Text>
                  <Text as="p" variant="bodyMd" tone="subdued">
                    Let customers share their referral link on social media
                  </Text>
                  <BlockStack gap="200">
                    <Checkbox
                      label="Facebook"
                      checked={facebook}
                      onChange={setFacebook}
                    />
                    <Checkbox
                      label="Twitter"
                      checked={twitter}
                      onChange={setTwitter}
                    />
                    <Checkbox
                      label="Email"
                      checked={email}
                      onChange={setEmail}
                    />
                    {email && (
                      <TextField
                        label="Subject (used only for Email)"
                        value={emailSubject}
                        onChange={setEmailSubject}
                        autoComplete="off"
                      />
                    )}
                    <TextField
                      label="Message"
                      value={shareMessage}
                      onChange={setShareMessage}
                      multiline={4}
                      autoComplete="off"
                    />
                  </BlockStack>
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </BlockStack>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Reward"
        primaryAction={{
          content: "Save",
          onAction: handleSaveReward,
        }}
        secondaryActions={[
          {
            content: "Cancel",
            onAction: () => setIsModalOpen(false),
          },
        ]}
      >
        <Modal.Section>
          <BlockStack gap="400">
             <Select
              label="Reward Type"
              options={[
                { label: "Amount Discount", value: "AMOUNT_DISCOUNT" },
                { label: "% Off Discount", value: "PERCENTAGE_OFF" },
                { label: "Free Shipping", value: "FREE_SHIPPING" },
                { label: "Bonus Points", value: "BONUS_POINTS" },
              ]}
              value={currentRewardType}
              onChange={(val) => {
                setCurrentRewardType(val);
                setCurrentRewardValue({
                  method: "ONE_TIME",
                  expiryType: "NEVER",
                  minOrderType: "NONE",
                  combineProduct: false,
                  combineOrder: false,
                  combineShipping: false,
                  appliesTo: "ALL"
                });
              }}
            />
            <Divider />
            {renderRewardForm()}
          </BlockStack>
        </Modal.Section>
      </Modal>
    </Page>
  );
}
