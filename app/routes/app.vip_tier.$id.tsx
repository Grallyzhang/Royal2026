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
  const { session } = await authenticate.admin(request);
  const { shop } = session;
  const { id } = params;
  const formData = await request.formData();
  
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const entryPoints = parseInt(formData.get("entryPoints") as string, 10);
  const icon = formData.get("icon") as string;
  const defaultIcon = formData.get("defaultIcon") as string;
  const benefitsString = formData.get("benefits") as string;
  const benefits = JSON.parse(benefitsString);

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
    return redirect("/app/vip_tier");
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
    return redirect("/app/vip_tier");
  }
}

const TierIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'bronze':
      return (
        <svg width="60" height="60" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M38.5396 69.531L31.5687 72.9128C30.7921 73.2911 29.8993 73.3544 29.0771 73.0894C28.255 72.8244 27.5672 72.2516 27.1578 71.491L23.5214 64.6874C23.2819 64.2411 22.944 63.8554 22.5332 63.5592C22.1224 63.2631 21.6495 63.0644 21.1505 62.9783L13.5141 61.651C12.6641 61.5078 11.9035 61.0386 11.3941 60.3432C10.8848 59.6477 10.6669 58.781 10.7868 57.9274L11.8778 50.3055C11.9479 49.806 11.9024 49.2971 11.7448 48.8179C11.5872 48.3388 11.3216 47.9022 10.9687 47.5419L5.57957 42.0074C4.97768 41.3924 4.64063 40.5661 4.64062 39.7055C4.64062 38.845 4.97768 38.0187 5.57957 37.4037L10.9723 31.8692C11.3242 31.5084 11.5886 31.0715 11.7449 30.5923C11.9013 30.1132 11.9455 29.6045 11.8741 29.1055L10.7868 21.4801C10.6669 20.6265 10.8848 19.7597 11.3941 19.0643C11.9035 18.3689 12.6641 17.8996 13.5141 17.7565L21.1541 16.4292C21.6531 16.343 22.126 16.1444 22.5368 15.8482C22.9476 15.5521 23.2856 15.1663 23.525 14.7201L27.1614 7.92009C27.5702 7.15977 28.2571 6.5869 29.0784 6.32125C29.8998 6.05559 30.792 6.11772 31.5687 6.49464L38.5396 9.87646C39.4596 10.3237 40.5396 10.3237 41.4632 9.87646L48.4341 6.49464C49.2107 6.11633 50.1035 6.05306 50.9256 6.31808C51.7478 6.58309 52.4356 7.15585 52.845 7.91646L56.4814 14.7201C56.7209 15.1663 57.0588 15.5521 57.4696 15.8482C57.8804 16.1444 58.3533 16.343 58.8523 16.4292L66.4887 17.7565C67.3387 17.8996 68.0993 18.3689 68.6087 19.0643C69.118 19.7597 69.3359 20.6265 69.2159 21.4801L68.125 29.1019C68.0549 29.6014 68.1004 30.1104 68.258 30.5895C68.4156 31.0687 68.6811 31.5052 69.0341 31.8655L74.4232 37.4001C75.0251 38.0151 75.3622 38.8414 75.3622 39.7019C75.3622 40.5624 75.0251 41.3887 74.4232 42.0037L69.0305 47.5383C68.6786 47.8991 68.4142 48.336 68.2579 48.8151C68.1015 49.2943 68.0573 49.803 68.1287 50.3019L69.2159 57.9237C69.3359 58.7774 69.118 59.6441 68.6087 60.3395C68.0993 61.035 67.3387 61.5042 66.4887 61.6474L58.8523 62.9783C58.3533 63.0644 57.8804 63.2631 57.4696 63.5592C57.0588 63.8554 56.7209 64.2411 56.4814 64.6874L52.845 71.4874C52.4356 71.4868 52.0284 71.5654 51.6434 71.7196C51.2584 71.8739 50.9084 72.1009 50.6133 72.3875C50.3181 72.6742 50.0842 73.0148 49.9248 73.3897C49.7654 73.7646 49.6836 74.1664 49.6836 74.5721V78.0818C49.6836 79.7836 48.3005 81.1666 46.5987 81.1666H27.1578L23.5214 64.6874Z" fill="#F0F0F0"/>
          <path d="M40 64.5199C26.1927 64.5199 15 53.4072 15 39.7054C15 25.9963 26.1927 14.8872 40 14.8872C53.8073 14.8872 65 25.9999 65 39.7054C65 53.4072 53.8073 64.5199 40 64.5199ZM40 61.2108C51.9636 61.2108 61.6655 51.5818 61.6655 39.7054C61.6655 27.8254 51.9673 18.1963 40 18.1963C28.0364 18.1963 18.3345 27.8254 18.3345 39.7054C18.3345 51.5818 28.0327 61.2108 40 61.2108Z" fill="#F19640"/>
          <path d="M28.1271 29.9633L32.8108 35.8833C32.8734 35.9628 32.9532 36.027 33.0442 36.0711C33.1352 36.1153 33.2351 36.1382 33.3362 36.1382C33.4374 36.1382 33.5372 36.1153 33.6282 36.0711C33.7192 36.027 33.7991 35.9628 33.8617 35.8833L39.4762 28.7851C39.5389 28.7057 39.6187 28.6415 39.7097 28.5974C39.8007 28.5532 39.9005 28.5303 40.0017 28.5303C40.1028 28.5303 40.2027 28.5532 40.2937 28.5974C40.3847 28.6415 40.4645 28.7057 40.5271 28.7851L46.1381 35.8833C46.2007 35.9621 46.2803 36.0257 46.371 36.0695C46.4617 36.1132 46.561 36.1359 46.6617 36.1359C46.7624 36.1359 46.8617 36.1132 46.9524 36.0695C47.043 36.0257 47.1227 35.9621 47.1853 35.8833L51.8799 29.9633C51.9705 29.8516 52.0948 29.7721 52.2342 29.7365C52.3736 29.701 52.5208 29.7113 52.6538 29.766C52.7869 29.8207 52.8988 29.9169 52.9729 30.0402C53.0471 30.1635 53.0795 30.3074 53.0653 30.4506L51.1162 47.0688H28.8908L26.9381 30.4506C26.9212 30.3063 26.9523 30.1605 27.0266 30.0356C27.1009 29.9107 27.2141 29.8138 27.349 29.7597C27.4836 29.7051 27.6323 29.6957 27.7727 29.7331C27.9131 29.7705 28.0375 29.8526 28.1271 29.967V29.9633Z" fill="#FFD79A"/>
          <path d="M29.9488 49.1782H50.0506C50.1894 49.1778 50.3269 49.2047 50.4553 49.2575C50.5837 49.3102 50.7003 49.3878 50.7987 49.4858C50.897 49.5838 50.975 49.7002 51.0282 49.8284C51.0814 49.9566 51.1088 50.094 51.1088 50.2328V51.4328C51.1088 52.0146 50.6361 52.4873 50.0506 52.4873H29.9488C29.81 52.4878 29.6725 52.4609 29.5441 52.4081C29.4158 52.3553 29.2991 52.2777 29.2008 52.1797C29.1025 52.0818 29.0245 51.9654 28.9712 51.8372C28.918 51.709 28.8906 51.5716 28.8906 51.4328V50.2328C28.8906 49.651 29.3634 49.1782 29.9488 49.1782Z" fill="#FFCE82"/>
        </svg>
      );
    case 'silver':
      return (
        <svg width="60" height="60" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M38.5396 69.531L31.5687 72.9128C30.7921 73.2911 29.8993 73.3544 29.0771 73.0894C28.255 72.8244 27.5672 72.2516 27.1578 71.491L23.5214 64.6874C23.2819 64.2411 22.944 63.8554 22.5332 63.5592C22.1224 63.2631 21.6495 63.0644 21.1505 62.9783L13.5141 61.651C12.6641 61.5078 11.9035 61.0386 11.3941 60.3432C10.8848 59.6477 10.6669 58.781 10.7868 57.9274L11.8778 50.3055C11.9479 49.806 11.9024 49.2971 11.7448 48.8179C11.5872 48.3388 11.3216 47.9022 10.9687 47.5419L5.57957 42.0074C4.97768 41.3924 4.64063 40.5661 4.64062 39.7055C4.64062 38.845 4.97768 38.0187 5.57957 37.4037L10.9723 31.8692C11.3242 31.5084 11.5886 31.0715 11.7449 30.5923C11.9013 30.1132 11.9455 29.6045 11.8741 29.1055L10.7868 21.4801C10.6669 20.6265 10.8848 19.7597 11.3941 19.0643C11.9035 18.3689 12.6641 17.8996 13.5141 17.7565L21.1541 16.4292C21.6531 16.343 22.126 16.1444 22.5368 15.8482C22.9476 15.5521 23.2856 15.1663 23.525 14.7201L27.1614 7.92009C27.5702 7.15977 28.2571 6.5869 29.0784 6.32125C29.8998 6.05559 30.792 6.11772 31.5687 6.49464L38.5396 9.87646C39.4596 10.3237 40.5396 10.3237 41.4632 9.87646L48.4341 6.49464C49.2107 6.11633 50.1035 6.05306 50.9256 6.31808C51.7478 6.58309 52.4356 7.15585 52.845 7.91646L56.4814 14.7201C56.7209 15.1663 57.0588 15.5521 57.4696 15.8482C57.8804 16.1444 58.3533 16.343 58.8523 16.4292L66.4887 17.7565C67.3387 17.8996 68.0993 18.3689 68.6087 19.0643C69.118 19.7597 69.3359 20.6265 69.2159 21.4801L68.125 29.1019C68.0549 29.6014 68.1004 30.1104 68.258 30.5895C68.4156 31.0687 68.6811 31.5052 69.0341 31.8655L74.4232 37.4001C75.0251 38.0151 75.3622 38.8414 75.3622 39.7019C75.3622 40.5624 75.0251 41.3887 74.4232 42.0037L69.0305 47.5383C68.6786 47.8991 68.4142 48.336 68.2579 48.8151C68.1015 49.2943 68.0573 49.803 68.1287 50.3019L69.2159 57.9237C69.3359 58.7774 69.118 59.6441 68.6087 60.3395C68.0993 61.035 67.3387 61.5042 66.4887 61.6474L58.8523 62.9783C58.3533 63.0644 57.8804 63.2631 57.4696 63.5592C57.0588 63.8554 56.7209 64.2411 56.4814 64.6874L52.845 71.4874C52.4356 71.4868 52.0284 71.5654 51.6434 71.7196C51.2584 71.8739 50.9084 72.1009 50.6133 72.3875C50.3181 72.6742 50.0842 73.0148 49.9248 73.3897C49.7654 73.7646 49.6836 74.1664 49.6836 74.5721V78.0818C49.6836 79.7836 48.3005 81.1666 46.5987 81.1666H27.1578L23.5214 64.6874Z" fill="#F0F0F0"/>
          <path d="M40 64.5199C26.1927 64.5199 15 53.4072 15 39.7054C15 25.9963 26.1927 14.8872 40 14.8872C53.8073 14.8872 65 25.9999 65 39.7054C65 53.4072 53.8073 64.5199 40 64.5199ZM40 61.2108C51.9636 61.2108 61.6655 51.5818 61.6655 39.7054C61.6655 27.8254 51.9673 18.1963 40 18.1963C28.0364 18.1963 18.3345 27.8254 18.3345 39.7054C18.3345 51.5818 28.0327 61.2108 40 61.2108Z" fill="#C7C5C5"/>
          <path d="M28.1271 29.9633L32.8108 35.8833C32.8734 35.9628 32.9532 36.027 33.0442 36.0711C33.1352 36.1153 33.2351 36.1382 33.3362 36.1382C33.4374 36.1382 33.5372 36.1153 33.6282 36.0711C33.7192 36.027 33.7991 35.9628 33.8617 35.8833L39.4762 28.7851C39.5389 28.7057 39.6187 28.6415 39.7097 28.5974C39.8007 28.5532 39.9005 28.5303 40.0017 28.5303C40.1028 28.5303 40.2027 28.5532 40.2937 28.5974C40.3847 28.6415 40.4645 28.7057 40.5271 28.7851L46.1381 35.8833C46.2007 35.9621 46.2803 36.0257 46.371 36.0695C46.4617 36.1132 46.561 36.1359 46.6617 36.1359C46.7624 36.1359 46.8617 36.1132 46.9524 36.0695C47.043 36.0257 47.1227 35.9621 47.1853 35.8833L51.8799 29.9633C51.9705 29.8516 52.0948 29.7721 52.2342 29.7365C52.3736 29.701 52.5208 29.7113 52.6538 29.766C52.7869 29.8207 52.8988 29.9169 52.9729 30.0402C53.0471 30.1635 53.0795 30.3074 53.0653 30.4506L51.1162 47.0688H28.8908L26.9381 30.4506C26.9212 30.3063 26.9523 30.1605 27.0266 30.0356C27.1009 29.9107 27.2141 29.8138 27.349 29.7597C27.4836 29.7051 27.6323 29.6957 27.7727 29.7331C27.9131 29.7705 28.0375 29.8526 28.1271 29.967V29.9633Z" fill="#F0F0F0"/>
          <path d="M29.9488 49.1782H50.0506C50.1894 49.1778 50.3269 49.2047 50.4553 49.2575C50.5837 49.3102 50.7003 49.3878 50.7987 49.4858C50.897 49.5838 50.975 49.7002 51.0282 49.8284C51.0814 49.9566 51.1088 50.094 51.1088 50.2328V51.4328C51.1088 52.0146 50.6361 52.4873 50.0506 52.4873H29.9488C29.81 52.4878 29.6725 52.4609 29.5441 52.4081C29.4158 52.3553 29.2991 52.2777 29.2008 52.1797C29.1025 52.0818 29.0245 51.9654 28.9712 51.8372C28.918 51.709 28.8906 51.5716 28.8906 51.4328V50.2328C28.8906 49.651 29.3634 49.1782 29.9488 49.1782Z" fill="#EAEAEA"/>
        </svg>
      );
    case 'gold':
      return (
        <svg width="60" height="60" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M38.5396 69.531L31.5687 72.9128C30.7921 73.2911 29.8993 73.3544 29.0771 73.0894C28.255 72.8244 27.5672 72.2516 27.1578 71.491L23.5214 64.6874C23.2819 64.2411 22.944 63.8554 22.5332 63.5592C22.1224 63.2631 21.6495 63.0644 21.1505 62.9783L13.5141 61.651C12.6641 61.5078 11.9035 61.0386 11.3941 60.3432C10.8848 59.6477 10.6669 58.781 10.7868 57.9274L11.8778 50.3055C11.9479 49.806 11.9024 49.2971 11.7448 48.8179C11.5872 48.3388 11.3216 47.9022 10.9687 47.5419L5.57957 42.0074C4.97768 41.3924 4.64063 40.5661 4.64062 39.7055C4.64062 38.845 4.97768 38.0187 5.57957 37.4037L10.9723 31.8692C11.3242 31.5084 11.5886 31.0715 11.7449 30.5923C11.9013 30.1132 11.9455 29.6045 11.8741 29.1055L10.7868 21.4801C10.6669 20.6265 10.8848 19.7597 11.3941 19.0643C11.9035 18.3689 12.6641 17.8996 13.5141 17.7565L21.1541 16.4292C21.6531 16.343 22.126 16.1444 22.5368 15.8482C22.9476 15.5521 23.2856 15.1663 23.525 14.7201L27.1614 7.92009C27.5702 7.15977 28.2571 6.5869 29.0784 6.32125C29.8998 6.05559 30.792 6.11772 31.5687 6.49464L38.5396 9.87646C39.4596 10.3237 40.5396 10.3237 41.4632 9.87646L48.4341 6.49464C49.2107 6.11633 50.1035 6.05306 50.9256 6.31808C51.7478 6.58309 52.4356 7.15585 52.845 7.91646L56.4814 14.7201C56.7209 15.1663 57.0588 15.5521 57.4696 15.8482C57.8804 16.1444 58.3533 16.343 58.8523 16.4292L66.4887 17.7565C67.3387 17.8996 68.0993 18.3689 68.6087 19.0643C69.118 19.7597 69.3359 20.6265 69.2159 21.4801L68.125 29.1019C68.0549 29.6014 68.1004 30.1104 68.258 30.5895C68.4156 31.0687 68.6811 31.5052 69.0341 31.8655L74.4232 37.4001C75.0251 38.0151 75.3622 38.8414 75.3622 39.7019C75.3622 40.5624 75.0251 41.3887 74.4232 42.0037L69.0305 47.5383C68.6786 47.8991 68.4142 48.336 68.2579 48.8151C68.1015 49.2943 68.0573 49.803 68.1287 50.3019L69.2159 57.9237C69.3359 58.7774 69.118 59.6441 68.6087 60.3395C68.0993 61.035 67.3387 61.5042 66.4887 61.6474L58.8523 62.9783C58.3533 63.0644 57.8804 63.2631 57.4696 63.5592C57.0588 63.8554 56.7209 64.2411 56.4814 64.6874L52.845 71.4874C52.4356 71.4868 52.0284 71.5654 51.6434 71.7196C51.2584 71.8739 50.9084 72.1009 50.6133 72.3875C50.3181 72.6742 50.0842 73.0148 49.9248 73.3897C49.7654 73.7646 49.6836 74.1664 49.6836 74.5721V78.0818C49.6836 79.7836 48.3005 81.1666 46.5987 81.1666H27.1578L23.5214 64.6874Z" fill="#F0F0F0"/>
          <path d="M40 64.5199C26.1927 64.5199 15 53.4072 15 39.7054C15 25.9963 26.1927 14.8872 40 14.8872C53.8073 14.8872 65 25.9999 65 39.7054C65 53.4072 53.8073 64.5199 40 64.5199ZM40 61.2108C51.9636 61.2108 61.6655 51.5818 61.6655 39.7054C61.6655 27.8254 51.9673 18.1963 40 18.1963C28.0364 18.1963 18.3345 27.8254 18.3345 39.7054C18.3345 51.5818 28.0327 61.2108 40 61.2108Z" fill="#EEC437"/>
          <path d="M28.1271 29.9633L32.8108 35.8833C32.8734 35.9628 32.9532 36.027 33.0442 36.0711C33.1352 36.1153 33.2351 36.1382 33.3362 36.1382C33.4374 36.1382 33.5372 36.1153 33.6282 36.0711C33.7192 36.027 33.7991 35.9628 33.8617 35.8833L39.4762 28.7851C39.5389 28.7057 39.6187 28.6415 39.7097 28.5974C39.8007 28.5532 39.9005 28.5303 40.0017 28.5303C40.1028 28.5303 40.2027 28.5532 40.2937 28.5974C40.3847 28.6415 40.4645 28.7057 40.5271 28.7851L46.1381 35.8833C46.2007 35.9621 46.2803 36.0257 46.371 36.0695C46.4617 36.1132 46.561 36.1359 46.6617 36.1359C46.7624 36.1359 46.8617 36.1132 46.9524 36.0695C47.043 36.0257 47.1227 35.9621 47.1853 35.8833L51.8799 29.9633C51.9705 29.8516 52.0948 29.7721 52.2342 29.7365C52.3736 29.701 52.5208 29.7113 52.6538 29.766C52.7869 29.8207 52.8988 29.9169 52.9729 30.0402C53.0471 30.1635 53.0795 30.3074 53.0653 30.4506L51.1162 47.0688H28.8908L26.9381 30.4506C26.9212 30.3063 26.9523 30.1605 27.0266 30.0356C27.1009 29.9107 27.2141 29.8138 27.349 29.7597C27.4836 29.7051 27.6323 29.6957 27.7727 29.7331C27.9131 29.7705 28.0375 29.8526 28.1271 29.967V29.9633Z" fill="#FFF2A0"/>
          <path d="M29.9488 49.1782H50.0506C50.1894 49.1778 50.3269 49.2047 50.4553 49.2575C50.5837 49.3102 50.7003 49.3878 50.7987 49.4858C50.897 49.5838 50.975 49.7002 51.0282 49.8284C51.0814 49.9566 51.1088 50.094 51.1088 50.2328V51.4328C51.1088 52.0146 50.6361 52.4873 50.0506 52.4873H29.9488C29.81 52.4878 29.6725 52.4609 29.5441 52.4081C29.4158 52.3553 29.2991 52.2777 29.2008 52.1797C29.1025 52.0818 29.0245 51.9654 28.9712 51.8372C28.918 51.709 28.8906 51.5716 28.8906 51.4328V50.2328C28.8906 49.651 29.3634 49.1782 29.9488 49.1782Z" fill="#FBE975"/>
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
    formData.append("icon", icon); // In a real app, upload file and get URL first
    formData.append("defaultIcon", defaultIcon);
    formData.append("benefits", JSON.stringify(benefits));
    submit(formData, { method: "post" });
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
