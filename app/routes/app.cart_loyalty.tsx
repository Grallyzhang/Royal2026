import { useState, useCallback, useEffect } from "react";
import {
  Page,
  Layout,
  Card,
  BlockStack,
  Text,
  TextField,
  ColorPicker,
  hsbToRgb,
  rgbToHex,
  hexToRgb,
  rgbToHsb,
  Box,
  InlineStack,
  Popover,
  Divider,
  Icon,
  Button,
  RangeSlider,
  Select,
  Checkbox,
  Banner,
} from "@shopify/polaris";
import {
  XIcon,
  GiftCardIcon,
    StarIcon,
} from "@shopify/polaris-icons";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { data, useLoaderData, useSubmit, useNavigate } from "react-router";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;
  
  // Get existing cart loyalty settings
  const cartLoyalty = await prisma.cartLoyalty.findUnique({
    where: { shop }
  });
  
  return data({ cartLoyalty });
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { session, admin } = await authenticate.admin(request);
  const shop = session.shop;
  const formData = await request.formData();
  
  const settings = {
    enabled: formData.get("enabled") === "true",
    earnRate: parseFloat(formData.get("earnRate") as string) || 0.01,
    minOrderAmount: parseFloat(formData.get("minOrderAmount") as string) || 0,
    maxEarnPoints: parseInt(formData.get("maxEarnPoints") as string) || 1000,
    redeemRate: parseFloat(formData.get("redeemRate") as string) || 0.01,
    minRedeemPoints: parseInt(formData.get("minRedeemPoints") as string) || 100,
    maxRedeemPoints: parseInt(formData.get("maxRedeemPoints") as string) || 1000,
    showInCart: formData.get("showInCart") === "true",
    showInDrawer: formData.get("showInDrawer") === "true",
    position: formData.get("position") as string || "bottom",
    primaryColor: formData.get("primaryColor") as string || "#6366F1",
    secondaryColor: formData.get("secondaryColor") as string || "#10B981",
    borderRadius: parseInt(formData.get("borderRadius") as string) || 8,
    customCss: formData.get("customCss") as string || "",
    autoApply: formData.get("autoApply") === "true",
    showIcon: formData.get("showIcon") === "true",
    iconStyle: formData.get("iconStyle") as string || "gift",
    earnMessage: formData.get("earnMessage") as string || "Earn {points} points",
    redeemMessage: formData.get("redeemMessage") as string || "Redeem {points} points for ${discount}",
    successMessage: formData.get("successMessage") as string || "Points applied successfully!",
    excludeProducts: formData.get("excludeProducts") as string || "[]",
    excludeCollections: formData.get("excludeCollections") as string || "[]",
  };
  
  try {
    // Ensure a Storefront Access Token exists and store it
    let storefrontToken: string | null = null;
    try {
      const tokensResp = await admin.graphql(`#graphql
        query {
          storefrontAccessTokens(first: 5) { edges { node { accessToken title } } }
        }
      `);
      const tokensData = await tokensResp.json();
      const edges = tokensData?.data?.storefrontAccessTokens?.edges || [];
      if (edges.length > 0) {
        storefrontToken = edges[0].node.accessToken;
      } else {
        const createResp = await admin.graphql(`#graphql
          mutation($title: String!) {
            storefrontAccessTokenCreate(input: { title: $title }) {
              storefrontAccessToken { accessToken }
              userErrors { message }
            }
          }
        `, { variables: { title: "Love Loyalty Cart" } });
        const createData = await createResp.json();
        storefrontToken = createData?.data?.storefrontAccessTokenCreate?.storefrontAccessToken?.accessToken || null;
      }
    } catch (e) {
      storefrontToken = null;
    }

    // Save to database
    await prisma.cartLoyalty.upsert({
      where: { shop },
      update: { ...settings, storefrontToken },
      create: { shop, ...settings, storefrontToken }
    });

    // Mirror status to Settings.redeemInCart for dashboard display
    await prisma.settings.upsert({
      where: { shop },
      update: { redeemInCart: settings.enabled },
      create: { shop, redeemInCart: settings.enabled },
    });

    // Write token to a shop metafield so theme extension can read it
    if (storefrontToken) {
      const shopResponse = await admin.graphql(
        `#graphql
        query {
          shop {
            id
          }
        }`
      );
      const shopData = await shopResponse.json();
      const shopId = shopData.data.shop.id;

      await admin.graphql(`#graphql
        mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
          metafieldsSet(metafields: $metafields) {
            metafields { id }
            userErrors { field message }
          }
        }
      `, {
        variables: {
          metafields: [{
            ownerId: shopId,
            namespace: "loyalty",
            key: "storefront_token",
            type: "single_line_text_field",
            value: storefrontToken,
          }]
        }
      });
    }
    
    // Update theme extension via GraphQL API
    const extensionSettings = {
      enabled: settings.enabled,
      primaryColor: settings.primaryColor,
      secondaryColor: settings.secondaryColor,
      borderRadius: settings.borderRadius,
      customCss: settings.customCss,
      showIcon: settings.showIcon,
      iconStyle: settings.iconStyle,
    };
    
    // Here you would make the actual GraphQL API call to update theme extension
    // For now, we'll just return success
    
    return data({ success: true, settings });
  } catch (error) {
    return data({ error: "Failed to save settings" }, { status: 500 });
  }
};

// Helper for color conversion
function hsbToHex(hsb: { hue: number; saturation: number; brightness: number }) {
  return rgbToHex(hsbToRgb(hsb));
}

function hexToHsbSafe(hex: string) {
    try {
        return rgbToHsb(hexToRgb(hex));
    } catch (e) {
        return { hue: 0, saturation: 0, brightness: 0 };
    }
}

// Color Picker Component
function ColorSetting({ label, color, onChange }: { label: string, color: { hue: number, saturation: number, brightness: number }, onChange: (color: { hue: number, saturation: number, brightness: number }) => void }) {
    const [popoverActive, setPopoverActive] = useState(false);
    const [hexValue, setHexValue] = useState(hsbToHex(color));

    useEffect(() => {
        setHexValue(hsbToHex(color));
    }, [color]);

    const togglePopoverActive = useCallback(() => setPopoverActive((active) => !active), []);

    const handleHexChange = useCallback((newValue: string) => {
        setHexValue(newValue);
        if (/^#[0-9A-F]{6}$/i.test(newValue)) {
            onChange(hexToHsbSafe(newValue));
        }
    }, [onChange]);

    const activator = (
        <div 
            onClick={togglePopoverActive}
            style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                backgroundColor: hsbToHex(color),
                border: '1px solid #e1e3e5',
                cursor: 'pointer',
                flexShrink: 0
            }} 
        />
    );

    return (
        <BlockStack gap="200">
            <Text as="p" variant="bodyMd">{label}</Text>
            <InlineStack gap="300" align="start" blockAlign="center">
                <Popover
                    active={popoverActive}
                    activator={activator}
                    onClose={togglePopoverActive}
                >
                    <Box padding="400">
                        <ColorPicker onChange={onChange} color={color} />
                    </Box>
                </Popover>
                <div style={{ flexGrow: 1 }}>
                    <TextField
                        label=""
                        labelHidden
                        value={hexValue}
                        onChange={handleHexChange}
                        autoComplete="off"
                    />
                </div>
            </InlineStack>
        </BlockStack>
    );
}

export default function CartLoyalty() {
  const { cartLoyalty } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigate = useNavigate();
  
  // Initialize state from loader data
  const [enabled, setEnabled] = useState(cartLoyalty?.enabled ?? false);
  const [earnRate, setEarnRate] = useState(cartLoyalty?.earnRate.toString() ?? "0.01");
  const [minOrderAmount, setMinOrderAmount] = useState(cartLoyalty?.minOrderAmount.toString() ?? "0");
  const [maxEarnPoints, setMaxEarnPoints] = useState(cartLoyalty?.maxEarnPoints.toString() ?? "1000");
  const [redeemRate, setRedeemRate] = useState(cartLoyalty?.redeemRate.toString() ?? "0.01");
  const [minRedeemPoints, setMinRedeemPoints] = useState(cartLoyalty?.minRedeemPoints.toString() ?? "100");
  const [maxRedeemPoints, setMaxRedeemPoints] = useState(cartLoyalty?.maxRedeemPoints.toString() ?? "1000");
  const [showInCart, setShowInCart] = useState(cartLoyalty?.showInCart ?? true);
  const [showInDrawer, setShowInDrawer] = useState(cartLoyalty?.showInDrawer ?? true);
  const [position, setPosition] = useState(cartLoyalty?.position ?? "bottom");
  const [primaryColor, setPrimaryColor] = useState(hexToHsbSafe(cartLoyalty?.primaryColor ?? "#6366F1"));
  const [secondaryColor, setSecondaryColor] = useState(hexToHsbSafe(cartLoyalty?.secondaryColor ?? "#10B981"));
  const [borderRadius, setBorderRadius] = useState(cartLoyalty?.borderRadius.toString() ?? "8");
  const [customCss, setCustomCss] = useState(cartLoyalty?.customCss ?? "");
  const [autoApply, setAutoApply] = useState(cartLoyalty?.autoApply ?? false);
  const [showIcon, setShowIcon] = useState(cartLoyalty?.showIcon ?? true);
  const [iconStyle, setIconStyle] = useState(cartLoyalty?.iconStyle ?? "gift");
  const [earnMessage, setEarnMessage] = useState(cartLoyalty?.earnMessage ?? "Earn {points} points");
  const [redeemMessage, setRedeemMessage] = useState(cartLoyalty?.redeemMessage ?? "Redeem {points} points for ${discount}");
  const [successMessage, setSuccessMessage] = useState(cartLoyalty?.successMessage ?? "Points applied successfully!");
  const [excludeProducts, setExcludeProducts] = useState(cartLoyalty?.excludeProducts ?? "[]");
  const [excludeCollections, setExcludeCollections] = useState(cartLoyalty?.excludeCollections ?? "[]");

  const handleSave = () => {
    const formData = new FormData();
    formData.set("enabled", enabled.toString());
    formData.set("earnRate", earnRate);
    formData.set("minOrderAmount", minOrderAmount);
    formData.set("maxEarnPoints", maxEarnPoints);
    formData.set("redeemRate", redeemRate);
    formData.set("minRedeemPoints", minRedeemPoints);
    formData.set("maxRedeemPoints", maxRedeemPoints);
    formData.set("showInCart", showInCart.toString());
    formData.set("showInDrawer", showInDrawer.toString());
    formData.set("position", position);
    formData.set("primaryColor", hsbToHex(primaryColor));
    formData.set("secondaryColor", hsbToHex(secondaryColor));
    formData.set("borderRadius", borderRadius);
    formData.set("customCss", customCss);
    formData.set("autoApply", autoApply.toString());
    formData.set("showIcon", showIcon.toString());
    formData.set("iconStyle", iconStyle);
    formData.set("earnMessage", earnMessage);
    formData.set("redeemMessage", redeemMessage);
    formData.set("successMessage", successMessage);
    formData.set("excludeProducts", excludeProducts);
    formData.set("excludeCollections", excludeCollections);
    
    submit(formData, { method: "POST" });
  };

  const cartPreviewStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 0 20px rgba(0,0,0,0.05)',
    width: '380px',
    fontFamily: '"Assistant", sans-serif',
    color: '#121212'
  };

  const widgetStyle = {
    backgroundColor: hsbToHex(primaryColor),
    color: '#ffffff',
    padding: '12px 16px',
    borderRadius: `${borderRadius}px`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  };

  const widgetBtnStyle = {
    backgroundColor: hsbToHex(secondaryColor),
    color: '#ffffff',
    borderRadius: `${borderRadius}px`,
    padding: '8px 16px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '14px',
  };

  return (
    <Page
        backAction={{ content: "Customize storefront", url: "/app/customize_storefront" }}
        title="Cart: Earn and redeem points"
        primaryAction={{ content: "Save", onAction: handleSave }}
    >
      <Layout>
        <Layout.Section variant="oneThird">
            <Card>
                <BlockStack gap="500">
                    <Text as="h2" variant="headingMd">Status</Text>
                    
                    <InlineStack align="space-between" blockAlign="center">
                        <Text as="p" variant="bodyMd">Enable cart loyalty</Text>
                        <Button
                            variant={enabled ? "primary" : "secondary"}
                            onClick={() => setEnabled(!enabled)}
                        >
                            {enabled ? "Active" : "Inactive"}
                        </Button>
                    </InlineStack>

                    <Text as="h2" variant="headingMd">Points Earning Rules</Text>
                    
                    <TextField
                        label="Points per $1 spent"
                        type="number"
                        value={earnRate}
                        onChange={setEarnRate}
                        step={0.01}
                        min="0"
                        autoComplete="off"
                        helpText="How many points customers earn per dollar spent"
                    />
                    
                    <TextField
                        label="Minimum order amount ($)"
                        type="number"
                        value={minOrderAmount}
                        onChange={setMinOrderAmount}
                        step={0.01}
                        min="0"
                        autoComplete="off"
                        helpText="Minimum order amount to earn points"
                    />
                    
                    <TextField
                        label="Maximum points per order"
                        type="number"
                        value={maxEarnPoints}
                        onChange={setMaxEarnPoints}
                        min="1"
                        autoComplete="off"
                        helpText="Maximum points that can be earned in a single order"
                    />

                    <Text as="h2" variant="headingMd">Points Redeeming Rules</Text>
                    
                    <TextField
                        label="Redemption rate ($ per point)"
                        type="number"
                        value={redeemRate}
                        onChange={setRedeemRate}
                        step={0.001}
                        min="0.001"
                        autoComplete="off"
                        helpText="How much discount each point is worth"
                    />
                    
                    <TextField
                        label="Minimum points to redeem"
                        type="number"
                        value={minRedeemPoints}
                        onChange={setMinRedeemPoints}
                        min="1"
                        autoComplete="off"
                        helpText="Minimum points required for redemption"
                    />
                    
                    <TextField
                        label="Maximum points per redemption"
                        type="number"
                        value={maxRedeemPoints}
                        onChange={setMaxRedeemPoints}
                        min="1"
                        autoComplete="off"
                        helpText="Maximum points that can be redeemed at once"
                    />

                    <Text as="h2" variant="headingMd">Display Options</Text>
                    
                    <Checkbox
                        label="Show in cart page"
                        checked={showInCart}
                        onChange={setShowInCart}
                    />
                    
                    <Checkbox
                        label="Show in cart drawer"
                        checked={showInDrawer}
                        onChange={setShowInDrawer}
                    />
                    
                    <Select
                        label="Position"
                        options={[
                            { label: "Top", value: "top" },
                            { label: "Bottom", value: "bottom" },
                            { label: "Custom", value: "custom" },
                        ]}
                        value={position}
                        onChange={setPosition}
                    />

                    <Text as="h2" variant="headingMd">Styling</Text>
                    
                    <ColorSetting label="Primary color" color={primaryColor} onChange={setPrimaryColor} />
                    <ColorSetting label="Secondary color" color={secondaryColor} onChange={setSecondaryColor} />
                    
                    <TextField
                        label="Border radius (px)"
                        type="number"
                        value={borderRadius}
                        onChange={setBorderRadius}
                        min="0"
                        max="50"
                        autoComplete="off"
                    />
                    
                    <Checkbox
                        label="Show icon"
                        checked={showIcon}
                        onChange={setShowIcon}
                    />
                    
                    {showIcon && (
                        <Select
                            label="Icon style"
                            options={[
                                { label: "Gift", value: "gift" },
                                { label: "Star", value: "star" },
                                { label: "Custom", value: "custom" },
                            ]}
                            value={iconStyle}
                            onChange={setIconStyle}
                        />
                    )}

                    <Text as="h2" variant="headingMd">Messages</Text>
                    
                    <TextField
                        label="Earn message"
                        value={earnMessage}
                        onChange={setEarnMessage}
                        helpText="Use {points} placeholder for points amount"
                        autoComplete="off"
                    />
                    
                    <TextField
                        label="Redeem message"
                        value={redeemMessage}
                        onChange={setRedeemMessage}
                        helpText="Use {points} and {discount} placeholders"
                        autoComplete="off"
                    />
                    
                    <TextField
                        label="Success message"
                        value={successMessage}
                        onChange={setSuccessMessage}
                        autoComplete="off"
                    />

                    <Text as="h2" variant="headingMd">Advanced</Text>
                    
                    <Checkbox
                        label="Auto-apply points at checkout"
                        checked={autoApply}
                        onChange={setAutoApply}
                    />
                    
                    <TextField
                        label="Exclude products (IDs)"
                        value={excludeProducts}
                        onChange={setExcludeProducts}
                        helpText="JSON array of product IDs to exclude"
                        multiline={2}
                        autoComplete="off"
                    />
                    
                    <TextField
                        label="Exclude collections (IDs)"
                        value={excludeCollections}
                        onChange={setExcludeCollections}
                        helpText="JSON array of collection IDs to exclude"
                        multiline={2}
                        autoComplete="off"
                    />

                    <Text as="h2" variant="headingMd">Custom CSS</Text>
                    
                    <TextField
                        label="Custom CSS"
                        value={customCss}
                        onChange={setCustomCss}
                        multiline={6}
                        autoComplete="off"
                        helpText="Add custom CSS to style the loyalty widget"
                    />
                </BlockStack>
            </Card>
        </Layout.Section>
        
        <Layout.Section>
            <Card>
                <BlockStack gap="400">
                    <Text as="h2" variant="headingMd">Preview</Text>
                    
                    {!enabled && (
                        <Banner tone="warning">
                            <p>Cart loyalty is currently disabled. Enable it to see the preview.</p>
                        </Banner>
                    )}
                    
                    <Box background="bg-surface-secondary" minHeight="600px" padding="600">
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                            
                            {/* Cart Preview Mockup */}
                            <div style={cartPreviewStyle}>
                                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '8px' }}>
                                    <span style={{ fontSize: '14px', letterSpacing: '2px', fontWeight: '600' }}>CART</span>
                                    <div style={{ background: '#9fa0a3', color: 'white', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>3</div>
                                </div>

                                {/* Product Row */}
                                <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', position: 'relative' }}>
                                    <div style={{ width: '80px', height: '80px', background: '#f4f4f4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <img src="https://cdn.shopify.com/s/files/1/0583/6465/7734/files/bouquet.png?v=1731654321" alt="Product" style={{ maxWidth: '100%', maxHeight: '100%' }} 
                                             onError={(e) => {e.currentTarget.style.display='none'; e.currentTarget.parentElement!.innerText='🌷'}}
                                        />
                                    </div>
                                    <div style={{ flexGrow: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '12px', letterSpacing: '1px', fontWeight: '600' }}>DATE BOUQUET</span>
                                            <div style={{ cursor: 'pointer' }}><Icon source={XIcon} tone="base" /></div>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                                            <div style={{ display: 'flex', border: '1px solid #e1e3e5', padding: '4px' }}>
                                                <div style={{ padding: '0 8px', cursor: 'pointer' }}>—</div>
                                                <div style={{ padding: '0 8px' }}>1</div>
                                                <div style={{ padding: '0 8px', cursor: 'pointer' }}>+</div>
                                            </div>
                                            <span style={{ color: '#8a8a8a', fontWeight: '500' }}>$ 50.00</span>
                                        </div>
                                    </div>
                                </div>

                                <Divider />
                                <div style={{ height: '32px' }}></div>

                                {/* Loyalty Widget */}
                                {enabled && (
                                    <div style={widgetStyle} className="loyalty-widget">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            {showIcon && (
                                                <div style={{ 
                                                    background: hsbToHex(secondaryColor),
                                                    padding: '6px', 
                                                    borderRadius: '6px',
                                                    display: 'flex'
                                                }}>
                                                    {iconStyle === 'gift' && <Icon source={GiftCardIcon} tone="base" />}
                                                    {iconStyle === 'star' && <Icon source={StarIcon} tone="base" />}
                                                </div>
                                            )}
                                            <Text as="span" variant="bodyMd">
                                                {earnMessage.replace('{points}', Math.floor(50 * parseFloat(earnRate)).toString())}
                                            </Text>
                                        </div>
                                        <button style={widgetBtnStyle}>Redeem Points</button>
                                    </div>
                                )}

                                {/* Totals */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                                    <span style={{ fontSize: '14px', letterSpacing: '1px' }}>TOTAL</span>
                                    <span style={{ fontSize: '16px', fontWeight: '600' }}>$ 50.00</span>
                                </div>
                                <div style={{ textAlign: 'right', fontSize: '10px', color: '#8a8a8a', marginBottom: '24px' }}>incl. 5% VAT</div>

                                {/* Checkout Button */}
                                <button style={{ 
                                    width: '100%', 
                                    background: 'black', 
                                    color: 'white', 
                                    padding: '16px', 
                                    border: 'none', 
                                    fontSize: '11px', 
                                    letterSpacing: '2px',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}>
                                    PROCEED TO CHECKOUT
                        </button>
                            </div>

                        {/* Apply custom CSS if valid */}
                        <style>{customCss}</style>
                        </div>
                    </Box>
                </BlockStack>
            </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
