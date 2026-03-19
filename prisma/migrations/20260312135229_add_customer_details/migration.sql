-- AlterTable
ALTER TABLE "Customer" ADD COLUMN "email" TEXT;
ALTER TABLE "Customer" ADD COLUMN "firstName" TEXT;
ALTER TABLE "Customer" ADD COLUMN "lastName" TEXT;

-- CreateTable
CREATE TABLE "ReferralSetting" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "shop" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'disabled',
    "friendReward" TEXT,
    "referrerReward" TEXT,
    "accountStatus" TEXT NOT NULL DEFAULT 'without_account',
    "shareFacebook" BOOLEAN NOT NULL DEFAULT false,
    "shareTwitter" BOOLEAN NOT NULL DEFAULT false,
    "shareEmail" BOOLEAN NOT NULL DEFAULT false,
    "emailSubject" TEXT,
    "shareMessage" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "ReferralSetting_shop_key" ON "ReferralSetting"("shop");
