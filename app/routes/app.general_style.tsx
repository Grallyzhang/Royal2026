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
} from "@shopify/polaris";
import {
    XIcon
} from "@shopify/polaris-icons";
import type { LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);
  return null;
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

// Updated Color Picker Component
function ColorSetting({ label, color, onChange }: { label: string, color: { hue: number, saturation: number, brightness: number }, onChange: (color: { hue: number, saturation: number, brightness: number }) => void }) {
    const [popoverActive, setPopoverActive] = useState(false);
    const [hexValue, setHexValue] = useState(hsbToHex(color));

    useEffect(() => {
        setHexValue(hsbToHex(color));
    }, [color]);

    const togglePopoverActive = useCallback(
        () => setPopoverActive((popoverActive) => !popoverActive),
        [],
    );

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

export default function GeneralStyle() {
  // Defaults based on screenshot
  const [btnBgColor, setBtnBgColor] = useState(hexToHsbSafe("#1e1c31")); 
  const [btnTextColor, setBtnTextColor] = useState(hexToHsbSafe("#ffffff")); 
  const [textColor, setTextColor] = useState(hexToHsbSafe("#1e1c31")); 
  const [bgColor, setBgColor] = useState(hexToHsbSafe("#e9e8ea")); 
  const [btnRadius, setBtnRadius] = useState("8");
  const [customCss, setCustomCss] = useState("");

  const handleSave = () => {
      console.log("Saving settings...");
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
    backgroundColor: hsbToHex(bgColor),
    color: hsbToHex(textColor),
    padding: '12px 16px',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  };

  const widgetBtnStyle = {
    backgroundColor: hsbToHex(btnBgColor),
    color: hsbToHex(btnTextColor),
    borderRadius: `${btnRadius}px`,
    padding: '8px 16px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '14px',
  };

  return (
    <Page
        backAction={{ content: "Customize storefront", url: "/app/customize_storefront" }}
        title="General style"
        primaryAction={{ content: "Save", onAction: handleSave }}
    >
      <Layout>
        <Layout.Section variant="oneThird">
            <Card>
                <BlockStack gap="500">
                    <Text as="h2" variant="headingMd">Colors</Text>
                    
                    <ColorSetting label="Button background color" color={btnBgColor} onChange={setBtnBgColor} />
                    <ColorSetting label="Button text color" color={btnTextColor} onChange={setBtnTextColor} />
                    <ColorSetting label="Text color" color={textColor} onChange={setTextColor} />
                    <ColorSetting label="Background color" color={bgColor} onChange={setBgColor} />

                    <TextField
                        label="Button radius"
                        type="number"
                        value={btnRadius}
                        onChange={setBtnRadius}
                        suffix="px"
                        autoComplete="off"
                    />

                    <TextField
                        label="Add styling with custom CSS"
                        value={customCss}
                        onChange={setCustomCss}
                        multiline={6}
                        autoComplete="off"
                    />
                </BlockStack>
            </Card>
        </Layout.Section>
        
        <Layout.Section>
            <Card>
                <BlockStack gap="400">
                    <Text as="h2" variant="headingMd">Preview</Text>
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
                                <div style={widgetStyle} className="loyalty-widget">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ 
                                            background: hsbToHex(btnBgColor),
                                            padding: '6px', 
                                            borderRadius: '6px',
                                            display: 'flex'
                                        }}>
                                             <svg width="18" height="21" viewBox="0 0 18 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M16.5 4.75H1.5C0.671573 4.75 0 5.42157 0 6.25V8.25C0 9.07843 0.671573 9.75 1.5 9.75H4.5H13.5H16.5C17.3284 9.75 18 9.07843 18 8.25V6.25C18 5.42157 17.3284 4.75 16.5 4.75Z" fill={hsbToHex(btnTextColor)}/>
                                                <path d="M9 3.25C9 1.86929 10.1193 0.75 11.5 0.75H12C13.1046 0.75 14 1.64543 14 2.75C14 3.85457 13.1046 4.75 12 4.75H9V3.25Z" stroke={hsbToHex(btnTextColor)} strokeWidth="1.5"/>
                                                <path d="M9 3.25C9 1.86929 7.88071 0.75 6.5 0.75H6C4.89543 0.75 4 1.64543 4 2.75C4 3.85457 4.89543 4.75 6 4.75H9V3.25Z" stroke={hsbToHex(btnTextColor)} strokeWidth="1.5"/>
                                                <path fillRule="evenodd" clipRule="evenodd" d="M1 11.25V16.75C1 18.9591 2.79086 20.75 5 20.75H8.2L8.2 11.25H1ZM9.7 11.25L9.7 20.75H13C15.2091 20.75 17 18.9591 17 16.75V11.25H9.7Z" fill={hsbToHex(btnTextColor)}/>
                                            </svg>
                                        </div>
                                        <Text as="span" variant="bodyMd">You have: 290 points</Text>
                                    </div>
                                    <button style={widgetBtnStyle}>Rewards</button>
                                </div>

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
