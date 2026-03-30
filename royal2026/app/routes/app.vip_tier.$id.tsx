import { useState, useCallback, useEffect } from "react";
import { data, redirect, useLoaderData, useSubmit, useNavigate, useNavigation } from "react-router";
import {
  Page,
  Layout,
  Card,
  FormLayout,
  TextField,
  Button,
  BlockStack,
  InlineStack,
  Text,
  Box,
  Divider,
  Checkbox,
  RadioButton,
  Icon,
  Modal,
  Select,
  Banner,
  Thumbnail,
  DropZone,
} from "@shopify/polaris";
import {
  PlusIcon,
  DeleteIcon,
  ImageIcon,
  NoteIcon
} from "@shopify/polaris-icons";
import { authenticate } from "../shopify.server";
import prisma from "../db.server";
// @ts-ignore
// import { ResourcePicker } from "@shopify/app-bridge-react";

export async function loader({ request, params }: { request: Request; params: any }) {
  const { admin } = await authenticate.admin(request);
  const { id } = params;

  if (id === "new") {
    return data({ tier: null });
  }

  const tier = await prisma.vipTier.findUnique({
    where: { id },
    include: { benefits: true },
  });

  if (!tier) {
    return redirect("/app/vip_tier");
  }

  return data({ tier });
}

export async function action({ request, params }: { request: Request; params: any }) {
  const { session, admin } = await authenticate.admin(request);
  const { shop } = session;
  const { id } = params;
  const formData = await request.formData();
  
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const entryPoints = parseInt(formData.get("entryPoints") as string, 10);
  let icon = formData.get("icon") as string;
  const iconFile = formData.get("iconFile") as File | null;
  const defaultIcon = formData.get("defaultIcon") as string;
  const benefitsString = formData.get("benefits") as string;
  const benefits = JSON.parse(benefitsString);

  if (iconFile && iconFile.size > 0) {
    try {
      const stagedResponse = await admin.graphql(`
        mutation stagedUploadsCreate($input: [StagedUploadInput!]!) {
          stagedUploadsCreate(input: $input) {
            stagedTargets {
              url
              resourceUrl
              parameters {
                name
                value
              }
            }
            userErrors {
              field
              message
            }
          }
        }`, {
        variables: {
          input: [{
            filename: iconFile.name,
            mimeType: iconFile.type,
            resource: "IMAGE",
            fileSize: iconFile.size.toString(),
            httpMethod: "POST"
          }],
        },
      });

      const stagedData = await stagedResponse.json();
      if (stagedData.data?.stagedUploadsCreate?.userErrors?.length > 0) {
        console.error("Staged upload errors:", stagedData.data.stagedUploadsCreate.userErrors);
      }
      const target = stagedData.data.stagedUploadsCreate.stagedTargets[0];

      const uploadBody = new FormData();
      target.parameters.forEach(({ name, value }: { name: string; value: string }) => {
        uploadBody.append(name, value);
      });
      uploadBody.append("file", iconFile);

      const uploadResult = await fetch(target.url, {
        method: "POST",
        body: uploadBody,
      });

      if (uploadResult.ok) {
        const fileCreateResponse = await admin.graphql(`
          mutation fileCreate($files: [FileCreateInput!]!) {
            fileCreate(files: $files) {
              files {
                id
                alt
                ... on MediaImage {
                  image {
                    url
                  }
                }
              }
              userErrors { field message }
            }
          }`, {
          variables: {
            files: [{
              originalSource: target.resourceUrl,
              contentType: "IMAGE",
              alt: name + " icon",
            }],
          },
        });
        
        const fileCreateData = await fileCreateResponse.json();
        
        if (fileCreateData.data?.fileCreate?.files?.[0]) {
          const fileId = fileCreateData.data.fileCreate.files[0].id;
          let fileUrl = fileCreateData.data.fileCreate.files[0].image?.url;
          
          let retries = 0;
          while (!fileUrl && retries < 10) {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const checkResponse = await admin.graphql(`
              query fileQuery($id: ID!) {
                node(id: $id) {
                  ... on MediaImage {
                    image {
                      url
                    }
                  }
                }
              }
            `, { variables: { id: fileId } });
            const checkData = await checkResponse.json();
            fileUrl = checkData.data.node?.image?.url;
            retries++;
          }
          
          if (fileUrl) {
            icon = fileUrl;
          }
        }
      }
    } catch (e) {
      console.error("Failed to upload icon to Shopify:", e);
    }
  }

  if (id === "new") {
    const newTier = await prisma.vipTier.create({
      data: {
        shop,
        name,
        description,
        entryPoints,
        icon,
        defaultIcon,
        benefits: {
          create: benefits.map((b: any) => ({
            type: b.type,
            value: JSON.stringify(b.value),
          })),
        },
      },
    });
  } else {
    // Update existing tier
    await prisma.$transaction([
      prisma.vipBenefit.deleteMany({ where: { tierId: id } }),
      prisma.vipTier.update({
        where: { id },
        data: {
          name,
          description,
          entryPoints,
          icon,
          defaultIcon,
          benefits: {
            create: benefits.map((b: any) => ({
              type: b.type,
              value: JSON.stringify(b.value),
            })),
          },
        },
      }),
    ]);
  }

  // Sync all tiers to Shopify Metafield
  const allTiers = await prisma.vipTier.findMany({
    where: { shop },
    include: { benefits: true },
    orderBy: { entryPoints: "asc" },
  });

  const tiersJson = allTiers.map((t: any) => {
    const tBenefits = t.benefits.map((b: any) => {
      const val = JSON.parse(b.value || "{}");
      let title = b.type;
      switch (b.type) {
        case "AMOUNT_DISCOUNT": title = `$${val.amount} off`; break;
        case "PERCENTAGE_OFF": title = `${val.percentage}% off`; break;
        case "FREE_SHIPPING": title = `Free Shipping`; break;
        case "PRODUCT_COLLECTION": title = `Free Product`; break;
        case "BONUS_POINTS": title = `${val.points} Bonus Points`; break;
      }
      return { title, type: b.type, value: val };
    });

    return {
      name: t.name,
      description: t.description,
      threshold: t.entryPoints,
      benefits: tBenefits,
      icon: t.icon,
      defaultIcon: t.defaultIcon || "bronze",
      default_icon: t.defaultIcon || "bronze"
    };
  });

  const shopData = await admin.graphql(`{ shop { id } }`);
  const shopJson = await shopData.json();
  const shopId = shopJson.data.shop.id;

  await admin.graphql(
    `#graphql
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        userErrors { field message }
      }
    }`,
    {
      variables: {
        metafields: [{
          ownerId: shopId,
          namespace: "loyalty",
          key: "vip_tiers",
          type: "json",
          value: JSON.stringify(tiersJson),
        }],
      },
    }
  );

  return redirect("/app/vip_tier");
}

const TierIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'bronze':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="71" height="68" viewBox="0 0 71 68" fill="none">
          <path d="M33.899 63.3743L26.928 66.7561C26.1515 67.1344 25.2587 67.1977 24.4365 66.9326C23.6144 66.6676 22.9266 66.0949 22.5171 65.3343L18.8808 58.5306C18.6413 58.0844 18.3033 57.6986 17.8925 57.4025C17.4817 57.1064 17.0089 56.9077 16.5099 56.8215L8.8735 55.4943C8.02346 55.3511 7.26284 54.8819 6.75349 54.1864C6.24414 53.491 6.02626 52.6242 6.14622 51.7706L7.23713 44.1488C7.30727 43.6493 7.26178 43.1404 7.10417 42.6612C6.94655 42.1821 6.68102 41.7455 6.32804 41.3852L0.938949 35.8506C0.337058 35.2356 0 34.4093 0 33.5488C0 32.6883 0.337058 31.862 0.938949 31.247L6.33168 25.7124C6.6836 25.3516 6.94793 24.9148 7.10429 24.4356C7.26064 23.9564 7.30485 23.4478 7.23349 22.9488L6.14622 15.3234C6.02626 14.4697 6.24414 13.603 6.75349 12.9075C7.26284 12.2121 8.02346 11.7429 8.8735 11.5997L16.5135 10.2724C17.0125 10.1863 17.4854 9.98762 17.8962 9.69149C18.307 9.39537 18.6449 9.00956 18.8844 8.56335L22.5208 1.76335C22.9296 1.00303 23.6164 0.430162 24.4378 0.164508C25.2592 -0.101147 26.1514 -0.0390203 26.928 0.337899L33.899 3.71972C34.819 4.16699 35.899 4.16699 36.8226 3.71972L43.7935 0.337899C44.5701 -0.0404101 45.4629 -0.103678 46.285 0.161337C47.1072 0.426352 47.795 0.999107 48.2044 1.75972L51.8408 8.56335C52.0802 9.00956 52.4182 9.39537 52.829 9.69149C53.2398 9.98762 53.7127 10.1863 54.2117 10.2724L61.848 11.5997C62.6981 11.7429 63.4587 12.2121 63.9681 12.9075C64.4774 13.603 64.6953 14.4697 64.5753 15.3234L63.4844 22.9452C63.4143 23.4447 63.4598 23.9536 63.6174 24.4328C63.775 24.9119 64.0405 25.3485 64.3935 25.7088L69.7826 31.2434C70.3845 31.8584 70.7215 32.6846 70.7215 33.5452C70.7215 34.4057 70.3845 35.232 69.7826 35.847L64.3899 41.3815C64.0379 41.7424 63.7736 42.1792 63.6173 42.6584C63.4609 43.1375 63.4167 43.6462 63.488 44.1452L64.5753 51.767C64.6953 52.6206 64.4774 53.4874 63.9681 54.1828C63.4587 54.8782 62.6981 55.3474 61.848 55.4906L54.2117 56.8215C53.7127 56.9077 53.2398 57.1064 52.829 57.4025C52.4182 57.6986 52.0802 58.0844 51.8408 58.5306L48.2044 65.3306C47.795 66.0912 47.1072 66.664 46.285 66.929C45.4629 67.194 44.5701 67.1308 43.7935 66.7524L36.8226 63.3706C36.3666 63.1504 35.8667 63.0363 35.3604 63.037C34.854 63.0376 34.3544 63.1529 33.899 63.3743Z" fill="#FFA54D"/>
          <path d="M35.3594 58.3632C21.5521 58.3632 10.3594 47.2505 10.3594 33.5487C10.3594 19.8396 21.5521 8.73047 35.3594 8.73047C49.1666 8.73047 60.3594 19.8432 60.3594 33.5487C60.3594 47.2505 49.1666 58.3632 35.3594 58.3632ZM35.3594 55.0541C47.323 55.0541 57.0248 45.425 57.0248 33.5487C57.0248 21.6687 47.3266 12.0396 35.3594 12.0396C23.3957 12.0396 13.6939 21.6687 13.6939 33.5487C13.6939 45.425 23.3921 55.0541 35.3594 55.0541Z" fill="#F19640"/>
          <path d="M23.4865 23.8066L28.1702 29.7266C28.2328 29.806 28.3126 29.8702 28.4036 29.9144C28.4946 29.9585 28.5945 29.9815 28.6956 29.9815C28.7968 29.9815 28.8966 29.9585 28.9876 29.9144C29.0786 29.8702 29.1584 29.806 29.2211 29.7266L34.8356 22.6284C34.8982 22.549 34.9781 22.4848 35.0691 22.4406C35.1601 22.3965 35.2599 22.3735 35.3611 22.3735C35.4622 22.3735 35.5621 22.3965 35.6531 22.4406C35.7441 22.4848 35.8239 22.549 35.8865 22.6284L41.4974 29.7266C41.5601 29.8054 41.6397 29.869 41.7304 29.9127C41.821 29.9564 41.9204 29.9792 42.0211 29.9792C42.1217 29.9792 42.2211 29.9564 42.3117 29.9127C42.4024 29.869 42.482 29.8054 42.5447 29.7266L47.2392 23.8066C47.3299 23.6949 47.4541 23.6153 47.5936 23.5798C47.733 23.5442 47.8801 23.5546 48.0132 23.6093C48.1463 23.664 48.2582 23.7601 48.3323 23.8834C48.4064 24.0067 48.4388 24.1507 48.4247 24.2939L46.4756 40.912H24.2502L22.2974 24.2939C22.2806 24.1496 22.3117 24.0037 22.386 23.8789C22.4602 23.754 22.5735 23.657 22.7083 23.603C22.843 23.5483 22.9917 23.539 23.1321 23.5764C23.2725 23.6138 23.3969 23.6959 23.4865 23.8102V23.8066Z" fill="#FFD79A"/>
          <path d="M25.3082 43.0215H45.41C45.5488 43.021 45.6863 43.0479 45.8147 43.1007C45.943 43.1535 46.0597 43.2311 46.158 43.3291C46.2563 43.427 46.3343 43.5435 46.3876 43.6716C46.4408 43.7998 46.4682 43.9372 46.4682 44.076V45.276C46.4682 45.8579 45.9955 46.3306 45.41 46.3306H25.3082C25.1694 46.3311 25.0319 46.3041 24.9035 46.2514C24.7751 46.1986 24.6585 46.121 24.5602 46.023C24.4618 45.925 24.3838 45.8086 24.3306 45.6804C24.2774 45.5523 24.25 45.4148 24.25 45.276V44.076C24.25 43.4942 24.7227 43.0215 25.3082 43.0215Z" fill="#FFCE82"/>
        </svg>
      );
    case 'silver':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="71" height="68" viewBox="0 0 71 68" fill="none">
          <path d="M33.899 63.3743L26.928 66.7561C26.1515 67.1344 25.2587 67.1977 24.4365 66.9326C23.6144 66.6676 22.9266 66.0949 22.5171 65.3343L18.8808 58.5306C18.6413 58.0844 18.3033 57.6986 17.8925 57.4025C17.4817 57.1064 17.0089 56.9077 16.5099 56.8215L8.8735 55.4943C8.02346 55.3511 7.26284 54.8819 6.75349 54.1864C6.24414 53.491 6.02626 52.6242 6.14622 51.7706L7.23713 44.1488C7.30727 43.6493 7.26178 43.1404 7.10417 42.6612C6.94655 42.1821 6.68102 41.7455 6.32804 41.3852L0.938949 35.8506C0.337058 35.2356 0 34.4093 0 33.5488C0 32.6883 0.337058 31.862 0.938949 31.247L6.33168 25.7124C6.6836 25.3516 6.94793 24.9148 7.10429 24.4356C7.26064 23.9564 7.30485 23.4478 7.23349 22.9488L6.14622 15.3234C6.02626 14.4697 6.24414 13.603 6.75349 12.9075C7.26284 12.2121 8.02346 11.7429 8.8735 11.5997L16.5135 10.2724C17.0125 10.1863 17.4854 9.98762 17.8962 9.69149C18.307 9.39537 18.6449 9.00956 18.8844 8.56335L22.5208 1.76335C22.9296 1.00303 23.6164 0.430162 24.4378 0.164508C25.2592 -0.101147 26.1514 -0.0390203 26.928 0.337899L33.899 3.71972C34.819 4.16699 35.899 4.16699 36.8226 3.71972L43.7935 0.337899C44.5701 -0.0404101 45.4629 -0.103678 46.285 0.161337C47.1072 0.426352 47.795 0.999107 48.2044 1.75972L51.8408 8.56335C52.0802 9.00956 52.4182 9.39537 52.829 9.69149C53.2398 9.98762 53.7127 10.1863 54.2117 10.2724L61.848 11.5997C62.6981 11.7429 63.4587 12.2121 63.9681 12.9075C64.4774 13.603 64.6953 14.4697 64.5753 15.3234L63.4844 22.9452C63.4143 23.4447 63.4598 23.9536 63.6174 24.4328C63.775 24.9119 64.0405 25.3485 64.3935 25.7088L69.7826 31.2434C70.3845 31.8584 70.7215 32.6846 70.7215 33.5452C70.7215 34.4057 70.3845 35.232 69.7826 35.847L64.3899 41.3815C64.0379 41.7424 63.7736 42.1792 63.6173 42.6584C63.4609 43.1375 63.4167 43.6462 63.488 44.1452L64.5753 51.767C64.6953 52.6206 64.4774 53.4874 63.9681 54.1828C63.4587 54.8782 62.6981 55.3474 61.848 55.4906L54.2117 56.8215C53.7127 56.9077 53.2398 57.1064 52.829 57.4025C52.4182 57.6986 52.0802 58.0844 51.8408 58.5306L48.2044 65.3306C47.795 66.0912 47.1072 66.664 46.285 66.929C45.4629 67.194 44.5701 67.1308 43.7935 66.7524L36.8226 63.3706C36.3666 63.1504 35.8667 63.0363 35.3604 63.037C34.854 63.0376 34.3544 63.1529 33.899 63.3743Z" fill="#D4D4D4"/>
          <path d="M35.3594 58.3632C21.5521 58.3632 10.3594 47.2505 10.3594 33.5487C10.3594 19.8396 21.5521 8.73047 35.3594 8.73047C49.1666 8.73047 60.3594 19.8432 60.3594 33.5487C60.3594 47.2505 49.1666 58.3632 35.3594 58.3632ZM35.3594 55.0541C47.323 55.0541 57.0248 45.425 57.0248 33.5487C57.0248 21.6687 47.3266 12.0396 35.3594 12.0396C23.3957 12.0396 13.6939 21.6687 13.6939 33.5487C13.6939 45.425 23.3921 55.0541 35.3594 55.0541Z" fill="#C7C5C5"/>
          <path d="M23.4865 23.8066L28.1702 29.7266C28.2328 29.806 28.3126 29.8702 28.4036 29.9144C28.4946 29.9585 28.5945 29.9815 28.6956 29.9815C28.7968 29.9815 28.8966 29.9585 28.9876 29.9144C29.0786 29.8702 29.1584 29.806 29.2211 29.7266L34.8356 22.6284C34.8982 22.549 34.9781 22.4848 35.0691 22.4406C35.1601 22.3965 35.2599 22.3735 35.3611 22.3735C35.4622 22.3735 35.5621 22.3965 35.6531 22.4406C35.7441 22.4848 35.8239 22.549 35.8865 22.6284L41.4974 29.7266C41.5601 29.8054 41.6397 29.869 41.7304 29.9127C41.821 29.9564 41.9204 29.9792 42.0211 29.9792C42.1217 29.9792 42.2211 29.9564 42.3117 29.9127C42.4024 29.869 42.482 29.8054 42.5447 29.7266L47.2392 23.8066C47.3299 23.6949 47.4541 23.6153 47.5936 23.5798C47.733 23.5442 47.8801 23.5546 48.0132 23.6093C48.1463 23.664 48.2582 23.7601 48.3323 23.8834C48.4064 24.0067 48.4388 24.1507 48.4247 24.2939L46.4756 40.912H24.2502L22.2974 24.2939C22.2806 24.1496 22.3117 24.0037 22.386 23.8789C22.4602 23.754 22.5735 23.657 22.7083 23.603C22.843 23.5483 22.9917 23.539 23.1321 23.5764C23.2725 23.6138 23.3969 23.6959 23.4865 23.8102V23.8066Z" fill="#F0F0F0"/>
          <path d="M25.3082 43.0215H45.41C45.5488 43.021 45.6863 43.0479 45.8147 43.1007C45.943 43.1535 46.0597 43.2311 46.158 43.3291C46.2563 43.427 46.3343 43.5435 46.3876 43.6716C46.4408 43.7998 46.4682 43.9372 46.4682 44.076V45.276C46.4682 45.8579 45.9955 46.3306 45.41 46.3306H25.3082C25.1694 46.3311 25.0319 46.3041 24.9035 46.2514C24.7751 46.1986 24.6585 46.121 24.5602 46.023C24.4618 45.925 24.3838 45.8086 24.3306 45.6804C24.2774 45.5523 24.25 45.4148 24.25 45.276V44.076C24.25 43.4942 24.7227 43.0215 25.3082 43.0215Z" fill="#EAEAEA"/>
        </svg>
      );
    case 'gold':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="71" height="68" viewBox="0 0 71 68" fill="none">
          <path d="M33.899 63.3743L26.928 66.7561C26.1515 67.1344 25.2587 67.1977 24.4365 66.9326C23.6144 66.6676 22.9266 66.0949 22.5171 65.3343L18.8808 58.5306C18.6413 58.0844 18.3033 57.6986 17.8925 57.4025C17.4817 57.1064 17.0089 56.9077 16.5099 56.8215L8.8735 55.4943C8.02346 55.3511 7.26284 54.8819 6.75349 54.1864C6.24414 53.491 6.02626 52.6242 6.14622 51.7706L7.23713 44.1488C7.30727 43.6493 7.26178 43.1404 7.10417 42.6612C6.94655 42.1821 6.68102 41.7455 6.32804 41.3852L0.938949 35.8506C0.337058 35.2356 0 34.4093 0 33.5488C0 32.6883 0.337058 31.862 0.938949 31.247L6.33168 25.7124C6.6836 25.3516 6.94793 24.9148 7.10429 24.4356C7.26064 23.9564 7.30485 23.4478 7.23349 22.9488L6.14622 15.3234C6.02626 14.4697 6.24414 13.603 6.75349 12.9075C7.26284 12.2121 8.02346 11.7429 8.8735 11.5997L16.5135 10.2724C17.0125 10.1863 17.4854 9.98762 17.8962 9.69149C18.307 9.39537 18.6449 9.00956 18.8844 8.56335L22.5208 1.76335C22.9296 1.00303 23.6164 0.430162 24.4378 0.164508C25.2592 -0.101147 26.1514 -0.0390203 26.928 0.337899L33.899 3.71972C34.819 4.16699 35.899 4.16699 36.8226 3.71972L43.7935 0.337899C44.5701 -0.0404101 45.4629 -0.103678 46.285 0.161337C47.1072 0.426352 47.795 0.999107 48.2044 1.75972L51.8408 8.56335C52.0802 9.00956 52.4182 9.39537 52.829 9.69149C53.2398 9.98762 53.7127 10.1863 54.2117 10.2724L61.848 11.5997C62.6981 11.7429 63.4587 12.2121 63.9681 12.9075C64.4774 13.603 64.6953 14.4697 64.5753 15.3234L63.4844 22.9452C63.4143 23.4447 63.4598 23.9536 63.6174 24.4328C63.775 24.9119 64.0405 25.3485 64.3935 25.7088L69.7826 31.2434C70.3845 31.8584 70.7215 32.6846 70.7215 33.5452C70.7215 34.4057 70.3845 35.232 69.7826 35.847L64.3899 41.3815C64.0379 41.7424 63.7736 42.1792 63.6173 42.6584C63.4609 43.1375 63.4167 43.6462 63.488 44.1452L64.5753 51.767C64.6953 52.6206 64.4774 53.4874 63.9681 54.1828C63.4587 54.8782 62.6981 55.3474 61.848 55.4906L54.2117 56.8215C53.7127 56.9077 53.2398 57.1064 52.829 57.4025C52.4182 57.6986 52.0802 58.0844 51.8408 58.5306L48.2044 65.3306C47.795 66.0912 47.1072 66.664 46.285 66.929C45.4629 67.194 44.5701 67.1308 43.7935 66.7524L36.8226 63.3706C36.3666 63.1504 35.8667 63.0363 35.3604 63.037C34.854 63.0376 34.3544 63.1529 33.899 63.3743Z" fill="#F5CF41"/>
          <path d="M35.3594 58.3632C21.5521 58.3632 10.3594 47.2505 10.3594 33.5487C10.3594 19.8396 21.5521 8.73047 35.3594 8.73047C49.1666 8.73047 60.3594 19.8432 60.3594 33.5487C60.3594 47.2505 49.1666 58.3632 35.3594 58.3632ZM35.3594 55.0541C47.323 55.0541 57.0248 45.425 57.0248 33.5487C57.0248 21.6687 47.3266 12.0396 35.3594 12.0396C23.3957 12.0396 13.6939 21.6687 13.6939 33.5487C13.6939 45.425 23.3921 55.0541 35.3594 55.0541Z" fill="#EEC437"/>
          <path d="M23.4865 23.8066L28.1702 29.7266C28.2328 29.806 28.3126 29.8702 28.4036 29.9144C28.4946 29.9585 28.5945 29.9815 28.6956 29.9815C28.7968 29.9815 28.8966 29.9585 28.9876 29.9144C29.0786 29.8702 29.1584 29.806 29.2211 29.7266L34.8356 22.6284C34.8982 22.549 34.9781 22.4848 35.0691 22.4406C35.1601 22.3965 35.2599 22.3735 35.3611 22.3735C35.4622 22.3735 35.5621 22.3965 35.6531 22.4406C35.7441 22.4848 35.8239 22.549 35.8865 22.6284L41.4974 29.7266C41.5601 29.8054 41.6397 29.869 41.7304 29.9127C41.821 29.9564 41.9204 29.9792 42.0211 29.9792C42.1217 29.9792 42.2211 29.9564 42.3117 29.9127C42.4024 29.869 42.482 29.8054 42.5447 29.7266L47.2392 23.8066C47.3299 23.6949 47.4541 23.6153 47.5936 23.5798C47.733 23.5442 47.8801 23.5546 48.0132 23.6093C48.1463 23.664 48.2582 23.7601 48.3323 23.8834C48.4064 24.0067 48.4388 24.1507 48.4247 24.2939L46.4756 40.912H24.2502L22.2974 24.2939C22.2806 24.1496 22.3117 24.0037 22.386 23.8789C22.4602 23.754 22.5735 23.657 22.7083 23.603C22.843 23.5483 22.9917 23.539 23.1321 23.5764C23.2725 23.6138 23.3969 23.6959 23.4865 23.8102V23.8066Z" fill="#FFF2A0"/>
          <path d="M25.3082 43.0215H45.41C45.5488 43.021 45.6863 43.0479 45.8147 43.1007C45.943 43.1535 46.0597 43.2311 46.158 43.3291C46.2563 43.427 46.3343 43.5435 46.3876 43.6716C46.4408 43.7998 46.4682 43.9372 46.4682 44.076V45.276C46.4682 45.8579 45.9955 46.3306 45.41 46.3306H25.3082C25.1694 46.3311 25.0319 46.3041 24.9035 46.2514C24.7751 46.1986 24.6585 46.121 24.5602 46.023C24.4618 45.925 24.3838 45.8086 24.3306 45.6804C24.2774 45.5523 24.25 45.4148 24.25 45.276V44.076C24.25 43.4942 24.7227 43.0215 25.3082 43.0215Z" fill="#FBE975"/>
        </svg>
      );
    default:
      return null;
  }
};

export default function VipTierDetail() {
  const { tier } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const isLoading = navigation.state === "submitting";

  const [name, setName] = useState(tier?.name || "");
  const [description, setDescription] = useState(tier?.description || "");
  const [entryPoints, setEntryPoints] = useState(tier?.entryPoints?.toString() || "0");
  // Icon handling - simple URL for now, but UI supports upload simulation
  const [icon, setIcon] = useState(tier?.icon || "");
  const [defaultIcon, setDefaultIcon] = useState(tier?.defaultIcon || "bronze");
  const [iconFile, setIconFile] = useState<File | null>(null);

  const [benefits, setBenefits] = useState<any[]>(
    tier?.benefits?.map((b: any) => ({ ...b, value: JSON.parse(b.value || "{}") })) || []
  );

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBenefitType, setCurrentBenefitType] = useState("AMOUNT_DISCOUNT");
  const [currentBenefitValue, setCurrentBenefitValue] = useState<any>({});
  
  // Resource Picker State
  // const [isResourcePickerOpen, setIsResourcePickerOpen] = useState(false);

  const handleSelectCollections = async () => {
    const selected = await (window as any).shopify.resourcePicker({
      type: "collection",
      multiple: true,
      selectionIds: currentBenefitValue.collections?.map((c: any) => ({ id: c.id })) || [],
    });

    if (selected) {
      const collections = selected.map((r: any) => ({ id: r.id, title: r.title }));
      setCurrentBenefitValue({ ...currentBenefitValue, collections });
    }
  };

  const handleAddBenefit = () => {
    setCurrentBenefitType("AMOUNT_DISCOUNT");
    setCurrentBenefitValue({});
    setIsModalOpen(true);
  };

  const handleSaveBenefit = () => {
    setBenefits([...benefits, { type: currentBenefitType, value: currentBenefitValue }]);
    setIsModalOpen(false);
  };

  const handleRemoveBenefit = (index: number) => {
    const newBenefits = [...benefits];
    newBenefits.splice(index, 1);
    setBenefits(newBenefits);
  };

  const handleSave = () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("entryPoints", entryPoints);
    if (iconFile) {
      formData.append("iconFile", iconFile);
    }
    formData.append("icon", icon);
    formData.append("defaultIcon", defaultIcon);
    formData.append("benefits", JSON.stringify(benefits));
    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  const handleDropZoneDrop = useCallback(
    (_dropFiles: File[], acceptedFiles: File[], _rejectedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setIconFile(acceptedFiles[0]);
        // Simulate upload by creating object URL
        setIcon(URL.createObjectURL(acceptedFiles[0])); 
      }
    },
    [],
  );

  const uploadedFile = icon ? (
    <BlockStack>
      <Thumbnail
        size="small"
        alt={iconFile?.name || "Tier Icon"}
        source={icon}
      />
      <Button variant="plain" onClick={() => { setIcon(""); setIconFile(null); }}>Remove</Button>
    </BlockStack>
  ) : (
    <DropZone onDrop={handleDropZoneDrop} accept="image/*" allowMultiple={false} variableHeight>
        <DropZone.FileUpload />
    </DropZone>
  );

  const renderBenefitForm = () => {
    const isAmountDiscount = currentBenefitType === "AMOUNT_DISCOUNT";
    const isPercentageDiscount = currentBenefitType === "PERCENTAGE_OFF";

    if (isAmountDiscount || isPercentageDiscount) {
      const isOneTime = currentBenefitValue.method !== "AUTOMATIC";
      
      return (
        <BlockStack gap="400">
          <Box paddingBlockEnd="400">
            <Text as="h3" variant="headingSm">Method</Text>
            <BlockStack gap="200">
              <RadioButton
                label="One-time discount code"
                checked={isOneTime}
                id="one_time"
                name="discount_method"
                onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, method: "ONE_TIME" })}
              />
              <RadioButton
                label="Automatic discount"
                checked={!isOneTime}
                id="automatic"
                name="discount_method"
                onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, method: "AUTOMATIC" })}
              />
            </BlockStack>
          </Box>

          <InlineStack gap="400" align="start">
            <Box width="50%">
                <TextField
                label={isOneTime ? "Name" : "Automatic discount title"}
                value={currentBenefitValue.title}
                onChange={(val) => setCurrentBenefitValue({ ...currentBenefitValue, title: val })}
                autoComplete="off"
                />
            </Box>
            <Box width="50%">
                <TextField
                label={isAmountDiscount ? "Customer gets X discount" : "Customer gets X% discount"}
                type="number"
                value={currentBenefitValue.amount}
                onChange={(val) => setCurrentBenefitValue({ ...currentBenefitValue, amount: val })}
                autoComplete="off"
                prefix={isAmountDiscount ? "$" : undefined}
                suffix={isPercentageDiscount ? "%" : undefined}
                />
            </Box>
          </InlineStack>

          {isOneTime && (
            <Box>
                <Text as="p" variant="bodyMd">Visible on storefront</Text>
            </Box>
          )}

          <Box>
            <Text as="h3" variant="headingSm">Minimum order value</Text>
            <BlockStack gap="200">
                <RadioButton
                    label="None"
                    checked={!currentBenefitValue.minOrderValue}
                    id="min_order_none"
                    name="min_order"
                    onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, minOrderValue: null })}
                />
                <RadioButton
                    label="Set minimum amount"
                    checked={currentBenefitValue.minOrderValue !== null && currentBenefitValue.minOrderValue !== undefined}
                    id="min_order_set"
                    name="min_order"
                    onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, minOrderValue: "0" })}
                />
                {currentBenefitValue.minOrderValue !== null && currentBenefitValue.minOrderValue !== undefined && (
                    <TextField
                        label="Minimum amount"
                        type="number"
                        value={currentBenefitValue.minOrderValue}
                        onChange={(val) => setCurrentBenefitValue({ ...currentBenefitValue, minOrderValue: val })}
                        autoComplete="off"
                        prefix="$"
                        labelHidden
                    />
                )}
            </BlockStack>
          </Box>

          {isOneTime && (
            <Box>
                <Text as="h3" variant="headingSm">Reward expiry</Text>
                <BlockStack gap="200">
                    <RadioButton
                        label="Never expire"
                        checked={!currentBenefitValue.expiryDays}
                        id="expiry_never"
                        name="expiry"
                        onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, expiryDays: null })}
                    />
                    <RadioButton
                        label="Expire after X days"
                        checked={currentBenefitValue.expiryDays !== null && currentBenefitValue.expiryDays !== undefined}
                        id="expiry_days"
                        name="expiry"
                        onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, expiryDays: "30" })}
                    />
                     {currentBenefitValue.expiryDays !== null && currentBenefitValue.expiryDays !== undefined && (
                        <TextField
                            label="Days"
                            type="number"
                            value={currentBenefitValue.expiryDays}
                            onChange={(val) => {
                                const num = parseInt(val);
                                if (num > 3600) return;
                                setCurrentBenefitValue({ ...currentBenefitValue, expiryDays: val });
                            }}
                            autoComplete="off"
                            suffix="days"
                            helpText="Max 3600 days"
                            labelHidden
                        />
                    )}
                </BlockStack>
            </Box>
          )}

           <Box>
            <Text as="h3" variant="headingSm">Combine with other discounts</Text>
            <BlockStack gap="200">
                <Checkbox
                    label="Product discount"
                    checked={currentBenefitValue.combinesWith?.product}
                    onChange={(val) => setCurrentBenefitValue({ 
                        ...currentBenefitValue, 
                        combinesWith: { ...currentBenefitValue.combinesWith, product: val } 
                    })}
                />
                <Checkbox
                    label="Order discount"
                    checked={currentBenefitValue.combinesWith?.order}
                    onChange={(val) => setCurrentBenefitValue({ 
                        ...currentBenefitValue, 
                        combinesWith: { ...currentBenefitValue.combinesWith, order: val } 
                    })}
                />
                <Checkbox
                    label="Free shipping"
                    checked={currentBenefitValue.combinesWith?.shipping}
                    onChange={(val) => setCurrentBenefitValue({ 
                        ...currentBenefitValue, 
                        combinesWith: { ...currentBenefitValue.combinesWith, shipping: val } 
                    })}
                />
            </BlockStack>
          </Box>

          <Box>
            <Text as="h3" variant="headingSm">Applied to</Text>
            <BlockStack gap="200">
                <RadioButton
                    label="All Products"
                    checked={!currentBenefitValue.appliedTo || currentBenefitValue.appliedTo === "ALL"}
                    id="applied_all"
                    name="applied_to"
                    onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, appliedTo: "ALL" })}
                />
                <RadioButton
                    label="Specific collections"
                    checked={currentBenefitValue.appliedTo === "COLLECTIONS"}
                    id="applied_collections"
                    name="applied_to"
                    onChange={() => setCurrentBenefitValue({ ...currentBenefitValue, appliedTo: "COLLECTIONS" })}
                />
                 {currentBenefitValue.appliedTo === "COLLECTIONS" && (
                    <BlockStack gap="200">
                         {currentBenefitValue.collections?.length > 0 ? (
                           <InlineStack gap="200">
                             {currentBenefitValue.collections.map((c: any) => (
                               <Box key={c.id} background="bg-surface-secondary" padding="200" borderRadius="200">
                                 <Text as="span" variant="bodySm">{c.title}</Text>
                               </Box>
                             ))}
                           </InlineStack>
                         ) : <Text as="p" tone="subdued">No collections selected</Text>}
                         <Button onClick={handleSelectCollections}>Select Collections</Button>
                    </BlockStack>
                )}
            </BlockStack>
          </Box>
        </BlockStack>
      );
    }

    switch (currentBenefitType) {
      case "FREE_SHIPPING":
        return (
          <TextField
            label="Maximum Shipping Amount (Optional)"
            type="number"
            value={currentBenefitValue.maxAmount}
            onChange={(val) => setCurrentBenefitValue({ ...currentBenefitValue, maxAmount: val })}
            autoComplete="off"
            prefix="$"
            helpText="Leave blank for unlimited"
          />
        );
      case "BONUS_POINTS":
        return (
          <BlockStack gap="400">
            <TextField
                label="Points Amount"
                type="number"
                value={currentBenefitValue.points}
                onChange={(val) => setCurrentBenefitValue({ ...currentBenefitValue, points: val })}
                autoComplete="off"
            />
            <TextField
                label="Points Multiplier"
                type="number"
                value={currentBenefitValue.multiplier || "1.00"}
                onChange={(val) => setCurrentBenefitValue({ ...currentBenefitValue, multiplier: val })}
                autoComplete="off"
                step={0.01}
                helpText="Example: 1.00 (Standard), 1.25 (1.25x Points)"
            />
          </BlockStack>
        );
      default:
        return null;
    }
  };

  const getBenefitSummary = (b: any) => {
    const val = b.value;
    switch (b.type) {
      case "AMOUNT_DISCOUNT": return `$${val.amount} off (${val.method === "ONE_TIME" ? "One-time" : "Automatic"})`;
      case "PERCENTAGE_OFF": return `${val.percentage}% off`;
      case "FREE_SHIPPING": return `Free Shipping ${val.maxAmount ? `(up to $${val.maxAmount})` : ""}`;
      case "BONUS_POINTS": return `${val.points} Bonus Points (Multiplier: ${val.multiplier || "1.00"}x)`;
      default: return b.type;
    }
  };

  return (
    <Page
      title={tier ? "Edit VIP Tier" : "Add VIP Tier"}
      backAction={{ content: "VIP Tiers", onAction: () => navigate("/app/vip_tier") }}
      primaryAction={{
        content: "Save",
        onAction: handleSave,
        loading: isLoading,
      }}
    >
      <BlockStack gap="500">
        <Layout>
          <Layout.Section>
            <BlockStack gap="500">
              <Card>
                <BlockStack gap="400">
                  <Text as="h2" variant="headingSm">Tier Details</Text>
                  <TextField
                    label="Tier Name"
                    value={name}
                    onChange={setName}
                    autoComplete="off"
                  />
                  <TextField
                    label="Tier Description"
                    value={description}
                    onChange={setDescription}
                    autoComplete="off"
                    multiline={3}
                  />
                  <TextField
                    label="Entry Points"
                    type="number"
                    value={entryPoints}
                    onChange={setEntryPoints}
                    autoComplete="off"
                    helpText="Points required to enter this tier"
                  />
                  
                  <Box paddingBlockStart="400">
                    <Text as="h3" variant="headingSm">Tier Icon</Text>
                    <BlockStack gap="400">
                      <Box>
                        <Text as="p" variant="bodyMd" tone="subdued">Select a default icon or upload your own.</Text>
                      </Box>
                      
                      <InlineStack gap="400">
                        <InlineStack gap="200" blockAlign="center">
                             <RadioButton
                                label="Bronze"
                                checked={defaultIcon === "bronze"}
                                id="icon_bronze"
                                name="default_icon"
                                onChange={() => setDefaultIcon("bronze")}
                             />
                             <TierIcon type="bronze" />
                        </InlineStack>

                        <InlineStack gap="200" blockAlign="center">
                             <RadioButton
                                label="Silver"
                                checked={defaultIcon === "silver"}
                                id="icon_silver"
                                name="default_icon"
                                onChange={() => setDefaultIcon("silver")}
                             />
                             <TierIcon type="silver" />
                        </InlineStack>

                        <InlineStack gap="200" blockAlign="center">
                             <RadioButton
                                label="Gold"
                                checked={defaultIcon === "gold"}
                                id="icon_gold"
                                name="default_icon"
                                onChange={() => setDefaultIcon("gold")}
                             />
                             <TierIcon type="gold" />
                        </InlineStack>
                      </InlineStack>

                      <Box paddingBlockStart="200">
                         <Text as="p" variant="bodyMd">Upload Custom Icon (Overrides default)</Text>
                         {uploadedFile}
                      </Box>
                    </BlockStack>
                  </Box>
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="400">
                  <InlineStack align="space-between">
                    <Text as="h2" variant="headingSm">Benefits</Text>
                    <Button onClick={handleAddBenefit} icon={PlusIcon}>Add Benefit</Button>
                  </InlineStack>
                  
                  {benefits.length === 0 ? (
                    <Text as="p" tone="subdued">No benefits added yet.</Text>
                  ) : (
                    <BlockStack gap="300">
                      {benefits.map((b, index) => (
                        <Box key={index} padding="300" background="bg-surface-secondary" borderRadius="200">
                          <InlineStack align="space-between" blockAlign="center">
                            <BlockStack gap="100">
                                <Text as="span" fontWeight="bold">{b.type.replace(/_/g, " ")}</Text>
                                <Text as="span" variant="bodySm" tone="subdued">{getBenefitSummary(b)}</Text>
                            </BlockStack>
                            <Button icon={DeleteIcon} variant="plain" tone="critical" onClick={() => handleRemoveBenefit(index)} />
                          </InlineStack>
                        </Box>
                      ))}
                    </BlockStack>
                  )}
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </BlockStack>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Benefit"
        primaryAction={{
          content: "Add",
          onAction: handleSaveBenefit,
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
              label="Benefit Type"
              options={[
                { label: "Amount Discount", value: "AMOUNT_DISCOUNT" },
                { label: "% Off Discount", value: "PERCENTAGE_OFF" },
                { label: "Free Shipping", value: "FREE_SHIPPING" },
                { label: "Bonus Points", value: "BONUS_POINTS" },
              ]}
              value={currentBenefitType}
              onChange={(val) => {
                setCurrentBenefitType(val);
                setCurrentBenefitValue({});
              }}
            />
            <Divider />
            {renderBenefitForm()}
          </BlockStack>
        </Modal.Section>
      </Modal>
    </Page>
  );
}
