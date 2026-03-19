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
  Modal,
  FormLayout,
  RadioButton,
  ChoiceList,
  Tag,
  LegacyStack,
} from "@shopify/polaris";

// Define the available redemption types
export type RedemptionRuleType =
  | "AMOUNT_DISCOUNT"
  | "PERCENTAGE_OFF"
  | "FREE_SHIPPING"
  | "FREE_PRODUCT";

// Define the shape of a redemption rule
export interface RedemptionRule {
  id: string;
  type: RedemptionRuleType;
  title: string;
  pointsCost: number; // 0 if custom
  isEnabled: boolean;
  settings: RedemptionSettings;
}

interface RedemptionSettings {
  // Reward details
  rewardType?: "fixed" | "custom"; // For Amount Discount
  discountAmount?: number; // For Amount/Percentage
  
  // Custom Amount Discount specifics
  exchangePoints?: number; // For every X points
  exchangeDiscount?: number; // Customer gets X discount
  minPointsSpent?: number; // Minimum points to spend
  maxPointsSpent?: number; // Maximum points to spend
  
  // Free Product / Collection specifics
  collectionIds?: string[]; // For Free Product (Collection)
  collectionTitles?: string[]; // To display selected collection names
  discountPercentage?: number; // For Free Product (Collection)

  // VIP Tiers
  vipAvailability: "all" | "specific";
  vipTiers?: string[];

  // Additional Settings
  minOrderValue?: string; // "" means None
  rewardExpiry?: string; // "" means Never (days)
  appliedTo?: "all" | "collections";
  appliedCollectionIds?: string[]; // For applied to collections
  appliedCollectionTitles?: string[]; // To display selected collection names
  
  combination: {
    product: boolean;
    order: boolean;
    shipping: boolean;
  };
  
  purchaseType: "one-time" | "subscription" | "both";
}

const ALL_REDEEM_WAYS: { type: RedemptionRuleType; label: string }[] = [
  { type: "AMOUNT_DISCOUNT", label: "Amount discount" },
  { type: "PERCENTAGE_OFF", label: "% off discount" },
  { type: "FREE_SHIPPING", label: "Free shipping" },
  { type: "FREE_PRODUCT", label: "Free product" },
];

// We will pass down VIP tiers as a prop to keep it dynamic.
// For now, these are the default tiers we set up in app.vip_tier.tsx
const VIP_TIERS_OPTIONS = [
  { label: "Bronze", value: "Bronze" },
  { label: "Silver", value: "Silver" },
  { label: "Gold", value: "Gold" },
];

export interface Collection {
  id: string;
  title: string;
}

export interface VIPTier {
  id: string;
  name: string;
}

interface WaysToRedeemProps {
  collections: Collection[];
  vipTiers?: VIPTier[];
  activeRules: RedemptionRule[];
  onChange: (rules: RedemptionRule[]) => void;
  pointsName: string;
}

export function WaysToRedeem({ collections, vipTiers = [], activeRules, onChange, pointsName }: WaysToRedeemProps) {
  const [popoverActive, setPopoverActive] = useState(false);
  const [editingRule, setEditingRule] = useState<RedemptionRule | null>(null);
  const [isNewRule, setIsNewRule] = useState(false);

  const togglePopover = useCallback(
    () => setPopoverActive((active) => !active),
    []
  );

  const handleAddWay = (type: RedemptionRuleType) => {
    const label = ALL_REDEEM_WAYS.find((w) => w.type === type)?.label || "";
    const newRule: RedemptionRule = {
      id: Date.now().toString(),
      type,
      title: label,
      pointsCost: 500,
      isEnabled: true,
      settings: {
        rewardType: "fixed",
        discountAmount: 10,
        exchangePoints: 100,
        exchangeDiscount: 1,
        vipAvailability: "all",
        vipTiers: [],
        minOrderValue: "",
        rewardExpiry: "",
        appliedTo: "all",
        combination: {
          product: false,
          order: false,
          shipping: false,
        },
        purchaseType: "both",
        collectionIds: [],
        collectionTitles: [],
        appliedCollectionIds: [],
        appliedCollectionTitles: [],
      },
    };

    // Type specific defaults
    if (type === "FREE_PRODUCT") {
        newRule.settings.discountPercentage = 100;
    }

    setEditingRule(newRule);
    setIsNewRule(true);
    setPopoverActive(false);
  };

  const handleEditRule = (rule: RedemptionRule) => {
    // Deep copy for settings to avoid mutation issues during edit
    setEditingRule(JSON.parse(JSON.stringify(rule)));
    setIsNewRule(false);
  };

  const handleSaveRule = (rule: RedemptionRule) => {
    if (isNewRule) {
      onChange([...activeRules, rule]);
    } else {
      onChange(
        activeRules.map((r) => (r.id === rule.id ? rule : r))
      );
    }
    setEditingRule(null);
  };

  const handleDeleteRule = (id: string) => {
    onChange(activeRules.filter((r) => r.id !== id));
    setEditingRule(null);
  };

  const handleCancelEdit = () => {
    setEditingRule(null);
  };

  const getRuleSummary = (rule: RedemptionRule, pointsName: string) => {
    if (rule.type === "AMOUNT_DISCOUNT") {
        if (rule.settings.rewardType === 'custom') {
            return `Customer selects ${pointsName} to redeem for discount (${rule.settings.exchangePoints || 100} ${pointsName} = $${rule.settings.exchangeDiscount || 1})`;
        }
        return `${rule.pointsCost} ${pointsName} for $${rule.settings.discountAmount} discount`;
    }
    if (rule.type === "PERCENTAGE_OFF") {
        return `${rule.pointsCost} ${pointsName} for ${rule.settings.discountAmount}% off`;
    }
    if (rule.type === "FREE_SHIPPING") {
        return `${rule.pointsCost} ${pointsName} for free shipping`;
    }
    if (rule.type === "FREE_PRODUCT") {
        return `${rule.pointsCost} ${pointsName} for ${rule.settings.discountPercentage}% off specific collections`;
    }
    return "";
  };

  return (
    <>
      <Card>
        <BlockStack gap="400">
          <InlineStack align="space-between" blockAlign="center">
            <Text as="h3" variant="headingSm">
              Ways to redeem {pointsName}
            </Text>
            <Box>
                <Popover
                active={popoverActive}
                activator={
                    <Button onClick={togglePopover} variant="primary">
                    Add way to redeem
                    </Button>
                }
                onClose={togglePopover}
                autofocusTarget="none"
                >
                <ActionList
                    actionRole="menuitem"
                    items={ALL_REDEEM_WAYS.map((option) => ({
                    content: option.label,
                    onAction: () => handleAddWay(option.type),
                    }))}
                />
                </Popover>
            </Box>
          </InlineStack>
          
          <Box paddingBlockStart="200">
             <BlockStack gap="400" align="center" inlineAlign="center">
                 <Text as="p" variant="bodyMd" tone="subdued">
                    Set rewards for redeeming {pointsName}
                 </Text>
             </BlockStack>
          </Box>

          <Box paddingBlockStart="200">
            {activeRules.length > 0 && (
              <BlockStack gap="300">
                {activeRules.map((rule) => (
                  <Card key={rule.id}>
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
        <WayToRedeemConfig
          rule={editingRule}
          onSave={handleSaveRule}
          onCancel={handleCancelEdit}
          onDelete={() => handleDeleteRule(editingRule.id)}
          isNew={isNewRule}
          collections={collections}
          vipTiers={vipTiers}
          pointsName={pointsName}
        />
      )}
    </>
  );
}

interface WayToRedeemConfigProps {
  rule: RedemptionRule;
  onSave: (rule: RedemptionRule) => void;
  onCancel: () => void;
  onDelete: () => void;
  isNew: boolean;
  collections: Collection[];
  vipTiers?: VIPTier[];
  pointsName: string;
}

function WayToRedeemConfig({
  rule,
  onSave,
  onCancel,
  onDelete,
  isNew,
  collections,
  vipTiers = [],
  pointsName,
}: WayToRedeemConfigProps) {
  const [currentRule, setCurrentRule] = useState<RedemptionRule>(rule);
  const { settings } = currentRule;
  
  // Custom Collection Picker state
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerAction, setPickerAction] = useState<"free_product" | "applied_to" | null>(null);

  const updateSettings = (newSettings: Partial<RedemptionSettings>) => {
    setCurrentRule({
      ...currentRule,
      settings: { ...currentRule.settings, ...newSettings },
    });
  };

  const handleSave = () => {
    onSave(currentRule);
  };

  const handleOpenPicker = (action: "free_product" | "applied_to") => {
    setPickerAction(action);
    setPickerOpen(true);
  };

  const handlePickerSelection = (selectedIds: string[]) => {
    const selectedCollections = collections.filter(c => selectedIds.includes(c.id));
    const ids = selectedCollections.map(c => c.id);
    const titles = selectedCollections.map(c => c.title);

    if (pickerAction === "free_product") {
      updateSettings({ collectionIds: ids, collectionTitles: titles });
    } else if (pickerAction === "applied_to") {
      updateSettings({ appliedCollectionIds: ids, appliedCollectionTitles: titles });
    }
    
    setPickerOpen(false);
    setPickerAction(null);
  };

  const handleRemoveCollection = (index: number, action: "free_product" | "applied_to") => {
      if (action === "free_product") {
          const newIds = [...(settings.collectionIds || [])];
          const newTitles = [...(settings.collectionTitles || [])];
          newIds.splice(index, 1);
          newTitles.splice(index, 1);
          updateSettings({ collectionIds: newIds, collectionTitles: newTitles });
      } else {
          const newIds = [...(settings.appliedCollectionIds || [])];
          const newTitles = [...(settings.appliedCollectionTitles || [])];
          newIds.splice(index, 1);
          newTitles.splice(index, 1);
          updateSettings({ appliedCollectionIds: newIds, appliedCollectionTitles: newTitles });
      }
  };

  const renderRewardSettings = () => {
    switch (currentRule.type) {
      case "AMOUNT_DISCOUNT":
        return (
          <BlockStack gap="400">
            <Text as="h3" variant="headingSm">Set reward</Text>
            <RadioButton
              label={`Fixed number of ${pointsName}`}
              helpText={`Customer gets a discount for a fixed number of ${pointsName}`}
              checked={settings.rewardType === "fixed"}
              id={`reward_fixed_${currentRule.id}`}
              name={`rewardType_${currentRule.id}`}
              onChange={() => updateSettings({ rewardType: "fixed" })}
            />
            <RadioButton
              label={`Custom number of ${pointsName}`}
              helpText={`Customer can select the number of ${pointsName} to spend`}
              checked={settings.rewardType === "custom"}
              id={`reward_custom_${currentRule.id}`}
              name={`rewardType_${currentRule.id}`}
              onChange={() => updateSettings({ rewardType: "custom" })}
            />

            {settings.rewardType === "fixed" ? (
                <BlockStack gap="300">
                    <InlineStack gap="300" align="start" blockAlign="end">
                         <TextField
                            label={`${pointsName} cost`}
                            type="number"
                            value={String(currentRule.pointsCost)}
                            onChange={(val) => setCurrentRule({...currentRule, pointsCost: Number(val)})}
                            autoComplete="off"
                            prefix={pointsName}
                        />
                        <TextField
                            label="Discount value"
                            type="number"
                            value={String(settings.discountAmount)}
                            onChange={(val) => updateSettings({ discountAmount: Number(val) })}
                            autoComplete="off"
                            prefix="$"
                        />
                    </InlineStack>
                    <Text as="p" tone="subdued">Customer gets ${settings.discountAmount} discount for {currentRule.pointsCost} {pointsName}.</Text>
                </BlockStack>
            ) : (
                 <BlockStack gap="400">
                    <InlineStack gap="300" align="start" blockAlign="end">
                        <TextField
                            label={`For every X ${pointsName}`}
                            type="number"
                            value={String(settings.exchangePoints || 100)}
                            onChange={(val) => updateSettings({ exchangePoints: Number(val) })}
                            autoComplete="off"
                            suffix={pointsName}
                        />
                        <TextField
                            label="Customer gets X discount"
                            type="number"
                            value={String(settings.exchangeDiscount || 1)}
                            onChange={(val) => updateSettings({ exchangeDiscount: Number(val) })}
                            autoComplete="off"
                            prefix="$"
                        />
                    </InlineStack>
                    
                    <Checkbox
                        label="Set minimum number of points spent"
                        checked={!!settings.minPointsSpent}
                        onChange={(val) => updateSettings({ minPointsSpent: val ? 100 : undefined })}
                    />
                    {!!settings.minPointsSpent && (
                        <Box paddingInlineStart="400">
                            <TextField
                                label="Minimum points"
                                type="number"
                                value={String(settings.minPointsSpent)}
                                onChange={(val) => updateSettings({ minPointsSpent: Number(val) })}
                                autoComplete="off"
                            />
                        </Box>
                    )}

                    <Checkbox
                        label="Set maximum number of points spent"
                        checked={!!settings.maxPointsSpent}
                        onChange={(val) => updateSettings({ maxPointsSpent: val ? 1000 : undefined })}
                    />
                    {!!settings.maxPointsSpent && (
                        <Box paddingInlineStart="400">
                            <TextField
                                label="Maximum points"
                                type="number"
                                value={String(settings.maxPointsSpent)}
                                onChange={(val) => updateSettings({ maxPointsSpent: Number(val) })}
                                autoComplete="off"
                            />
                        </Box>
                    )}
                 </BlockStack>
            )}
          </BlockStack>
        );

      case "PERCENTAGE_OFF":
        return (
             <BlockStack gap="400">
                <Text as="h3" variant="headingSm">Set reward</Text>
                <InlineStack gap="300" align="start" blockAlign="end">
                    <TextField
                        label={`${pointsName} cost`}
                        type="number"
                        value={String(currentRule.pointsCost)}
                        onChange={(val) => setCurrentRule({...currentRule, pointsCost: Number(val)})}
                        autoComplete="off"
                        prefix={pointsName}
                    />
                    <TextField
                        label="Discount percentage"
                        type="number"
                        value={String(settings.discountAmount)}
                        onChange={(val) => updateSettings({ discountAmount: Number(val) })}
                        autoComplete="off"
                        suffix="%"
                    />
                </InlineStack>
                 <Text as="p" tone="subdued">Customer gets {settings.discountAmount}% discount for {currentRule.pointsCost} {pointsName}.</Text>
            </BlockStack>
        );

      case "FREE_SHIPPING":
        return (
             <BlockStack gap="400">
                <Text as="h3" variant="headingSm">Set reward</Text>
                <TextField
                    label={`${pointsName} cost`}
                    type="number"
                    value={String(currentRule.pointsCost)}
                    onChange={(val) => setCurrentRule({...currentRule, pointsCost: Number(val)})}
                    autoComplete="off"
                    prefix={pointsName}
                />
                 <Text as="p" tone="subdued">Customer gets Free Shipping for {currentRule.pointsCost} {pointsName}.</Text>
            </BlockStack>
        );
      
      case "FREE_PRODUCT":
         return (
             <BlockStack gap="400">
                <Text as="h3" variant="headingSm">Set reward</Text>
                
                <BlockStack gap="200">
                    <Text as="p" variant="bodyMd">Select Collections</Text>
                    <InlineStack gap="200" wrap>
                        {settings.collectionTitles && settings.collectionTitles.length > 0 ? (
                            settings.collectionTitles.map((title, index) => (
                                <Tag key={index} onRemove={() => handleRemoveCollection(index, "free_product")}>{title}</Tag>
                            ))
                        ) : (
                             <Text as="p" tone="subdued">No collections selected</Text>
                        )}
                        <Button onClick={() => handleOpenPicker("free_product")}>Browse</Button>
                    </InlineStack>
                </BlockStack>
                
                <InlineStack gap="300" align="start" blockAlign="end">
                    <TextField
                        label={`${pointsName} cost`}
                        type="number"
                        value={String(currentRule.pointsCost)}
                        onChange={(val) => setCurrentRule({...currentRule, pointsCost: Number(val)})}
                        autoComplete="off"
                        prefix={pointsName}
                    />
                    <TextField
                        label="Discount percentage"
                        type="number"
                        value={String(settings.discountPercentage)}
                        onChange={(val) => updateSettings({ discountPercentage: Number(val) })}
                        autoComplete="off"
                        suffix="%"
                    />
                </InlineStack>
                 <Text as="p" tone="subdued">Customer gets {settings.discountPercentage}% discount on selected collections for {currentRule.pointsCost} {pointsName}.</Text>
            </BlockStack>
        );

      default:
        return null;
    }
  };

  const renderVIPTiers = () => {
    return (
      <BlockStack gap="400">
        <Text as="h3" variant="headingSm">VIP tiers</Text>
        <RadioButton
            label="Available on all tiers"
            checked={settings.vipAvailability === "all"}
            id={`vip_all_${currentRule.id}`}
            name={`vipAvailability_${currentRule.id}`}
            onChange={() => updateSettings({ vipAvailability: "all" })}
        />
        <RadioButton
            label="Limit availability to specific tiers"
            checked={settings.vipAvailability === "specific"}
            id={`vip_specific_${currentRule.id}`}
            name={`vipAvailability_${currentRule.id}`}
            onChange={() => updateSettings({ vipAvailability: "specific" })}
        />
        
        {settings.vipAvailability === "specific" && (
             <Box paddingInlineStart="400">
                <ChoiceList
                    title="Select VIP Tiers"
                    titleHidden
                    choices={vipTiers.length > 0 ? vipTiers.map(tier => ({ label: tier.name, value: tier.id })) : VIP_TIERS_OPTIONS}
                    selected={settings.vipTiers || []}
                    onChange={(val) => updateSettings({ vipTiers: val })}
                    allowMultiple
                />
            </Box>
        )}
      </BlockStack>
    );
  };

  const renderAdditionalSettings = () => {
    return (
      <BlockStack gap="400">
        <Text as="h3" variant="headingSm">Additional settings</Text>
        
        {/* Minimum Order Value */}
        <TextField
            label="Minimum order value"
            value={settings.minOrderValue}
            onChange={(val) => updateSettings({ minOrderValue: val })}
            placeholder="None"
            autoComplete="off"
            type="number"
            prefix="$"
            helpText="Leave empty for None"
        />

        {/* Reward Expiry */}
        <TextField
            label="Reward expiry"
            value={settings.rewardExpiry}
            onChange={(val) => updateSettings({ rewardExpiry: val })}
            placeholder="Never expire"
            autoComplete="off"
            type="number"
            suffix="days"
            helpText="Leave empty for Never expire"
        />

        {/* Applied To (Only for Amount and % off) */}
        {(currentRule.type === "AMOUNT_DISCOUNT" || currentRule.type === "PERCENTAGE_OFF") && (
             <Select
                label="Applied to"
                options={[
                    {label: "All Products", value: "all"},
                    {label: "Specific collections", value: "collections"}
                ]}
                value={settings.appliedTo}
                onChange={(val) => updateSettings({ appliedTo: val as any })}
             />
        )}
        {settings.appliedTo === 'collections' && (
             <BlockStack gap="200">
                <Text as="p" variant="bodyMd">Selected Collections</Text>
                <InlineStack gap="200" wrap>
                    {settings.appliedCollectionTitles && settings.appliedCollectionTitles.length > 0 ? (
                        settings.appliedCollectionTitles.map((title, index) => (
                            <Tag key={index} onRemove={() => handleRemoveCollection(index, "applied_to")}>{title}</Tag>
                        ))
                    ) : (
                         <Text as="p" tone="subdued">No collections selected</Text>
                    )}
                    <Button onClick={() => handleOpenPicker("applied_to")}>Browse</Button>
                </InlineStack>
            </BlockStack>
        )}

        {/* Combine with */}
        <Box>
            <Text as="p" variant="bodyMd">Combine with other discounts</Text>
            <LegacyStack vertical spacing="tight">
                <Checkbox
                    label="Product discount"
                    checked={settings.combination.product}
                    onChange={(val) => updateSettings({ combination: {...settings.combination, product: val} })}
                />
                <Checkbox
                    label="Order discount"
                    checked={settings.combination.order}
                    onChange={(val) => updateSettings({ combination: {...settings.combination, order: val} })}
                />
                <Checkbox
                    label="Free shipping"
                    checked={settings.combination.shipping}
                    onChange={(val) => updateSettings({ combination: {...settings.combination, shipping: val} })}
                />
            </LegacyStack>
        </Box>

        {/* Purchase Type */}
        <Select
            label="Purchase Type"
            options={[
                {label: "One-time purchase", value: "one-time"},
                {label: "Subscription", value: "subscription"},
                {label: "Both", value: "both"}
            ]}
            value={settings.purchaseType}
            onChange={(val) => updateSettings({ purchaseType: val as any })}
        />

      </BlockStack>
    );
  };

  return (
    <Modal
      open={true}
      onClose={onCancel}
      title={isNew ? `Add ${currentRule.title}` : `Edit ${currentRule.title}`}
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
                label="Title"
                value={currentRule.title}
                onChange={(val) => setCurrentRule({ ...currentRule, title: val })}
                autoComplete="off"
            />
            {renderRewardSettings()}
            <Box paddingBlockStart="400">
                {renderVIPTiers()}
            </Box>
            <Box paddingBlockStart="400">
                {renderAdditionalSettings()}
            </Box>
        </FormLayout>
        
        {pickerOpen && (
            <Modal
                open={pickerOpen}
                onClose={() => setPickerOpen(false)}
                title="Select Collections"
                primaryAction={{
                    content: "Done",
                    onAction: () => setPickerOpen(false),
                }}
            >
                <Modal.Section>
                    <ChoiceList
                        title="Collections"
                        titleHidden
                        choices={collections.map(c => ({label: c.title, value: c.id}))}
                        selected={
                            pickerAction === "free_product"
                            ? (settings.collectionIds || [])
                            : (settings.appliedCollectionIds || [])
                        }
                        onChange={handlePickerSelection}
                        allowMultiple
                    />
                </Modal.Section>
            </Modal>
        )}
      </Modal.Section>
    </Modal>
  );
}
