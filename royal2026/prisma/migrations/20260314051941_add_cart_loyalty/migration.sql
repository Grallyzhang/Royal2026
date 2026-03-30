-- CreateTable
CREATE TABLE "CartLoyalty" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "storefrontToken" TEXT,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "earnRate" DECIMAL NOT NULL DEFAULT 0.01,
    "minOrderAmount" DECIMAL NOT NULL DEFAULT 0.00,
    "maxEarnPoints" INTEGER NOT NULL DEFAULT 1000,
    "redeemRate" DECIMAL NOT NULL DEFAULT 0.01,
    "minRedeemPoints" INTEGER NOT NULL DEFAULT 100,
    "maxRedeemPoints" INTEGER NOT NULL DEFAULT 1000,
    "showInCart" BOOLEAN NOT NULL DEFAULT true,
    "showInDrawer" BOOLEAN NOT NULL DEFAULT true,
    "position" TEXT NOT NULL DEFAULT 'bottom',
    "primaryColor" TEXT NOT NULL DEFAULT '#6366F1',
    "secondaryColor" TEXT NOT NULL DEFAULT '#10B981',
    "borderRadius" INTEGER NOT NULL DEFAULT 8,
    "customCss" TEXT DEFAULT '',
    "autoApply" BOOLEAN NOT NULL DEFAULT false,
    "showIcon" BOOLEAN NOT NULL DEFAULT true,
    "iconStyle" TEXT NOT NULL DEFAULT 'gift',
    "earnMessage" TEXT NOT NULL DEFAULT 'Earn {points} points',
    "redeemMessage" TEXT NOT NULL DEFAULT 'Redeem {points} points for ${discount}',
    "successMessage" TEXT NOT NULL DEFAULT 'Points applied successfully!',
    "excludeProducts" TEXT,
    "excludeCollections" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "CartLoyalty_shop_key" ON "CartLoyalty"("shop");
