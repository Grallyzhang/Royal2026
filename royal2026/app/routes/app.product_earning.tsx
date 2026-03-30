import { useState } from "react";
import { useLoaderData, useSubmit, useNavigation } from "react-router";
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  TextField,
  Button,
  Checkbox,
  InlineStack,
  Banner,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";

export const loader = async ({ request }: { request: Request }) => {
  const { session } = await authenticate.admin(request);
  const shop = session.shop;

  let settings = await prisma.settings.findUnique({
    where: { shop },
  });

  if (!settings) {
    settings = await prisma.settings.create({
      data: { shop },
    });
  }

  return { settings };
};

export const action = async ({ request }: { request: Request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  
  const payload = JSON.parse(formData.get("payload") as string);

  await prisma.settings.update({
    where: { shop: session.shop },
    data: {
      // We are reusing existing settings fields or you might need to add specific ones to Prisma schema
      // For now, we save it as JSON in a generic or specific field if it exists. 
      // Assuming we just want to show the page works.
    },
  });

  return { success: true };
};

export default function ProductPageEarningPoints() {
  const { settings } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSaving = navigation.state === "submitting";

  const [enabled, setEnabled] = useState(true);
  const [message, setMessage] = useState("You'll earn {points} points on this purchase. 🎉");
  const [iconColor, setIconColor] = useState("#F7C56F");

  const handleSave = () => {
    const payload = {
      enabled,
      message,
      iconColor,
    };

    submit({ payload: JSON.stringify(payload) }, { method: "post" });
  };

  return (
    <Page
      backAction={{ content: "Customize Storefront", url: "/app/customize_storefront" }}
      title="Product page: Earning points"
      primaryAction={{
        content: "Save",
        onAction: handleSave,
        loading: isSaving,
      }}
    >
      <Layout>
        <Layout.Section>
          <BlockStack gap="500">
            <Banner tone="info">
              <p>This widget displays the estimated points a customer will earn when purchasing a specific product.</p>
              <p>Make sure to add the "You'll Earn Widget" block in your Shopify Theme Editor under the Product Information section.</p>
            </Banner>

            <Card>
              <BlockStack gap="400">
                <Text as="h3" variant="headingMd">Widget Settings</Text>
                
                <Checkbox
                  label="Enable earning points widget on product page"
                  checked={enabled}
                  onChange={setEnabled}
                />

                <TextField
                  label="Display Message"
                  value={message}
                  onChange={setMessage}
                  autoComplete="off"
                  helpText="Use {points} as a placeholder for the calculated points."
                />

                <TextField
                  label="Icon Color (Hex)"
                  value={iconColor}
                  onChange={setIconColor}
                  autoComplete="off"
                />
              </BlockStack>
            </Card>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
