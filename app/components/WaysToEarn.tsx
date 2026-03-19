import { useState, useCallback } from "react";
import {
  Card,
  BlockStack,
  Text,
  Button,
  Box,
  InlineStack,
  Popover,
  ActionList,
  TextField,
  Checkbox,
  Select,
  Banner,
  Modal,
  FormLayout,
} from "@shopify/polaris";

// Define the available earning types
export type EarningRuleType =
  | "SIGN_UP"
  | "PLACE_ORDER"
  | "FOLLOW_X"
  | "FOLLOW_INSTAGRAM"
  | "FOLLOW_TIKTOK"
  | "LIKE_FACEBOOK"
  | "SHARE_X"
  | "SHARE_FACEBOOK"
  | "VISIT_LINK"
  | "SUBSCRIBE_NEWSLETTER"
  | "BIRTHDAY";

// Define the shape of an earning rule
export interface EarningRule {
  type: EarningRuleType;
  title: string;
  points: number;
  isEnabled: boolean;
  settings: Record<string, any> & { redirectUrl?: string };
}

// List of all available earning ways
const ALL_EARNING_WAYS: { type: EarningRuleType; label: string }[] = [
  { type: "SIGN_UP", label: "Sign up" },
  { type: "PLACE_ORDER", label: "Place an order" },
  { type: "FOLLOW_X", label: "Follow on X" },
  { type: "FOLLOW_INSTAGRAM", label: "Follow on Instagram" },
  { type: "FOLLOW_TIKTOK", label: "Follow on TikTok" },
  { type: "LIKE_FACEBOOK", label: "Like Facebook page" },
  { type: "SHARE_X", label: "Share link on X" },
  { type: "SHARE_FACEBOOK", label: "Share link on Facebook" },
  { type: "VISIT_LINK", label: "Visit a link" },
  { type: "SUBSCRIBE_NEWSLETTER", label: "Subscribe to newsletter" },
  { type: "BIRTHDAY", label: "Birthday points" },
];

interface WaysToEarnProps {
  activeRules: EarningRule[];
  onChange: (rules: EarningRule[]) => void;
  pointsName: string;
}

export function WaysToEarn({ activeRules, onChange, pointsName }: WaysToEarnProps) {
  // State for the "Add way to earn" popover
  const [popoverActive, setPopoverActive] = useState(false);
  
  // State for the currently editing rule (null means list view)
  const [editingRule, setEditingRule] = useState<EarningRule | null>(null);
  const [isNewRule, setIsNewRule] = useState(false);

  const togglePopover = useCallback(
    () => setPopoverActive((active) => !active),
    []
  );

  // Filter available options for the dropdown (exclude already active ones)
  const availableOptions = ALL_EARNING_WAYS.filter(
    (option) => !activeRules.some((rule) => rule.type === option.type)
  );

  const handleAddWay = (type: EarningRuleType) => {
    const label = ALL_EARNING_WAYS.find((w) => w.type === type)?.label || "";
    const newRule: EarningRule = {
      type,
      title: label,
      points: 100, // Default points
      isEnabled: true,
      settings: {}, // Default empty settings
    };
    
    // Initialize default settings based on type
    if (type === "PLACE_ORDER") {
      newRule.settings = {
        rewardType: "fixed", // or 'percentage'
        pointsPerUnit: 10,
        currencyUnit: 1,
        awardTrigger: "fulfilled", // or 'placed'
        excludedProducts: [],
        vipMultiplier: false,
        redirectUrl: "/", // Default to home
      };
    } else if (type === "FOLLOW_X") {
      newRule.settings = { username: "" };
    } else if (type === "FOLLOW_INSTAGRAM") {
        newRule.settings = { username: "" };
    } else if (type === "FOLLOW_TIKTOK") {
        newRule.settings = { username: "" };
    } else if (type === "LIKE_FACEBOOK") {
        newRule.settings = { pageName: "" };
    } else if (type === "SHARE_X") {
        newRule.settings = { url: "", message: "" };
    } else if (type === "SHARE_FACEBOOK") {
        newRule.settings = { url: "", message: "" };
    } else if (type === "VISIT_LINK") {
        newRule.settings = { url: "", buttonLabel: "Visit Link" };
    } else if (type === "SUBSCRIBE_NEWSLETTER") {
        newRule.settings = { buttonLabel: "Subscribe" };
    }

    setEditingRule(newRule);
    setIsNewRule(true);
    setPopoverActive(false);
  };

  const handleEditRule = (rule: EarningRule) => {
    setEditingRule({ ...rule });
    setIsNewRule(false);
  };

  const handleSaveRule = (rule: EarningRule) => {
    if (isNewRule) {
      onChange([...activeRules, rule]);
    } else {
      onChange(
        activeRules.map((r) => (r.type === rule.type ? rule : r))
      );
    }
    setEditingRule(null);
  };

  const handleDeleteRule = (type: EarningRuleType) => {
    onChange(activeRules.filter((r) => r.type !== type));
    setEditingRule(null);
  };

  const handleCancelEdit = () => {
    setEditingRule(null);
  };

  return (
    <>
      <Card>
        <BlockStack gap="400">
          <InlineStack align="space-between" blockAlign="center">
            <Text as="h3" variant="headingSm">
              Ways to earn {pointsName}
            </Text>
            <Box>
              <Popover
                active={popoverActive}
                activator={
                  <Button onClick={togglePopover} variant="primary">
                    Add way to earn
                  </Button>
                }
                onClose={togglePopover}
                autofocusTarget="none"
              >
                <ActionList
                  actionRole="menuitem"
                  items={availableOptions.map((option) => ({
                    content: option.label,
                    onAction: () => handleAddWay(option.type),
                  }))}
                />
              </Popover>
            </Box>
          </InlineStack>

          <Box paddingBlockStart="200">
            {activeRules.length === 0 ? (
              <Text as="p" tone="subdued">
                No earning ways configured yet. Click "Add way to earn" to start.
              </Text>
            ) : (
              <BlockStack gap="300">
                {activeRules.map((rule) => (
                  <Card key={rule.type}>
                    <InlineStack align="space-between" blockAlign="center">
                      <BlockStack gap="100">
                        <Text as="h3" variant="headingSm">
                          {rule.title}
                        </Text>
                        <Text as="p" tone="subdued">
                          {getRuleSummary(rule, pointsName)}
                        </Text>
                      </BlockStack>
                      <Button onClick={() => handleEditRule(rule)}>Edit</Button>
                    </InlineStack>
                  </Card>
                ))}
              </BlockStack>
            )}
          </Box>
        </BlockStack>
      </Card>

      {editingRule && (
        <WayToEarnConfig
          rule={editingRule}
          onSave={handleSaveRule}
          onCancel={handleCancelEdit}
          onDelete={() => handleDeleteRule(editingRule.type)}
          isNew={isNewRule}
          pointsName={pointsName}
        />
      )}
    </>
  );
}

function getRuleSummary(rule: EarningRule, pointsName: string): string {
  if (rule.type === "SIGN_UP") return `${rule.points} ${pointsName} for signing up`;
  if (rule.type === "PLACE_ORDER") {
    if (rule.settings.rewardType === "percentage") {
        return `Earn ${rule.points} ${pointsName} for every ${rule.settings.currencyUnit || "$1"} spent`;
    }
    return `Earn ${rule.points} ${pointsName} for every order`;
  }
  return `${rule.points} ${pointsName}`;
}

interface WayToEarnConfigProps {
  rule: EarningRule;
  onSave: (rule: EarningRule) => void;
  onCancel: () => void;
  onDelete: () => void;
  isNew: boolean;
  pointsName: string;
}

function WayToEarnConfig({
  rule,
  onSave,
  onCancel,
  onDelete,
  isNew,
  pointsName,
}: WayToEarnConfigProps) {
  const [points, setPoints] = useState(rule.points);
  const [settings, setSettings] = useState(rule.settings);

  const handleSave = () => {
    onSave({ ...rule, points, settings });
  };

  const renderSpecificSettings = () => {
    switch (rule.type) {
      case "SIGN_UP":
        return (
          <Text as="p" tone="subdued">
            Customers earn {pointsName} when they create an account.
          </Text>
        );
      case "PLACE_ORDER":
        return (
          <BlockStack gap="400">
             <Text as="p" tone="subdued">
                Earn {pointsName} for every order placed.
             </Text>
             <Select
                label="Earning Type"
                options={[
                    {label: `Fixed ${pointsName} per order`, value: "fixed"},
                    {label: `${pointsName} per currency spent`, value: "percentage"}
                ]}
                value={settings.rewardType}
                onChange={(val) => setSettings({...settings, rewardType: val})}
             />
             <Select
                label={`Award ${pointsName} When`}
                options={[
                    {label: "Order is fulfilled", value: "fulfilled"},
                    {label: "Order is placed", value: "placed"}
                ]}
                value={settings.awardTrigger}
                onChange={(val) => setSettings({...settings, awardTrigger: val})}
             />
             <Checkbox
                label="Enable VIP Tier Multipliers"
                checked={settings.vipMultiplier}
                onChange={(val) => setSettings({...settings, vipMultiplier: val})}
             />
             <TextField
                label="Redirect URL"
                value={settings.redirectUrl}
                onChange={(val) => setSettings({...settings, redirectUrl: val})}
                autoComplete="off"
                placeholder="/"
                helpText="The URL to redirect to when 'Keep Shopping' is clicked. Default: /"
             />
          </BlockStack>
        );
      case "FOLLOW_X":
        return (
          <TextField
            label="X Username"
            value={settings.username}
            onChange={(val) => setSettings({ ...settings, username: val })}
            prefix="@"
            autoComplete="off"
            helpText={`Link: https://x.com/${settings.username || ""}`}
          />
        );
      case "FOLLOW_INSTAGRAM":
        return (
            <TextField
                label="Instagram Username"
                value={settings.username}
                onChange={(val) => setSettings({ ...settings, username: val })}
                prefix="@"
                autoComplete="off"
                helpText={`Link: https://www.instagram.com/${settings.username || ""}`}
            />
        );
      case "FOLLOW_TIKTOK":
        return (
            <TextField
                label="TikTok Username"
                value={settings.username}
                onChange={(val) => setSettings({ ...settings, username: val })}
                prefix="@"
                autoComplete="off"
                helpText={`Link: https://www.tiktok.com/${settings.username || ""}`}
            />
        );
      case "LIKE_FACEBOOK":
        return (
            <TextField
                label="Facebook Page Name"
                value={settings.pageName}
                onChange={(val) => setSettings({ ...settings, pageName: val })}
                prefix="facebook.com/"
                autoComplete="off"
                helpText={`Link: https://www.facebook.com/${settings.pageName || ""}`}
            />
        );
      case "SHARE_X":
        return (
            <BlockStack gap="400">
                <TextField
                    label="Link URL to Share"
                    value={settings.url}
                    onChange={(val) => setSettings({ ...settings, url: val })}
                    autoComplete="off"
                />
                <TextField
                    label="Message to Share"
                    value={settings.message}
                    onChange={(val) => setSettings({ ...settings, message: val })}
                    autoComplete="off"
                    multiline={3}
                />
            </BlockStack>
        );
      case "SHARE_FACEBOOK":
        return (
            <BlockStack gap="400">
                 <Banner tone="info">
                    Ensure you have checked Facebook's redirect URL sharing documentation.
                 </Banner>
                <TextField
                    label="Link URL to Share"
                    value={settings.url}
                    onChange={(val) => setSettings({ ...settings, url: val })}
                    autoComplete="off"
                />
                 <TextField
                    label="Message to Share"
                    value={settings.message}
                    onChange={(val) => setSettings({ ...settings, message: val })}
                    autoComplete="off"
                    multiline={3}
                />
            </BlockStack>
        );
      case "VISIT_LINK":
        return (
            <BlockStack gap="400">
                <TextField
                    label="Target URL"
                    value={settings.url}
                    onChange={(val) => setSettings({ ...settings, url: val })}
                    autoComplete="off"
                />
                <TextField
                    label="Button Label"
                    value={settings.buttonLabel}
                    onChange={(val) => setSettings({ ...settings, buttonLabel: val })}
                    autoComplete="off"
                />
            </BlockStack>
        );
      case "SUBSCRIBE_NEWSLETTER":
        return (
          <BlockStack gap="400">
            <TextField
                label="Button Label"
                value={settings.buttonLabel}
                onChange={(val) => setSettings({ ...settings, buttonLabel: val })}
                autoComplete="off"
                placeholder="Subscribe"
            />
            <TextField
                label="Popup Title"
                value={settings.popupTitle}
                onChange={(val) => setSettings({ ...settings, popupTitle: val })}
                autoComplete="off"
                placeholder="Stay in the Loop"
            />
            <TextField
                label="Popup Subtitle"
                value={settings.popupSubtitle}
                onChange={(val) => setSettings({ ...settings, popupSubtitle: val })}
                autoComplete="off"
                placeholder="Enter your email"
            />
            <TextField
                label="Warning Text"
                value={settings.popupWarning}
                onChange={(val) => setSettings({ ...settings, popupWarning: val })}
                autoComplete="off"
                placeholder="By signing up, I agree..."
                multiline={2}
            />
          </BlockStack>
        );
      case "BIRTHDAY":
        return (
             <Text as="p" tone="subdued">
                Customers receive {pointsName} on their birthday (if set in account).
            </Text>
        );
      default:
        return null;
    }
  };

  return (
    <Modal
      open={true}
      onClose={onCancel}
      title={isNew ? `Add ${rule.title}` : `Edit ${rule.title}`}
      primaryAction={{
        content: "Save",
        onAction: handleSave,
      }}
      secondaryActions={[
        {
          content: "Cancel",
          onAction: onCancel,
        },
        ...(isNew
          ? []
          : [
              {
                content: "Delete",
                onAction: onDelete,
                destructive: true,
              },
            ]),
      ]}
    >
      <Modal.Section>
        <FormLayout>
            <TextField
                label="Points Amount"
                type="number"
                value={String(points)}
                onChange={(val) => setPoints(Number(val))}
                autoComplete="off"
            />
            {renderSpecificSettings()}
        </FormLayout>
      </Modal.Section>
    </Modal>
  );
}
