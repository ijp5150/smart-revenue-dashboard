/*
  Warnings:

  - You are about to drop the column `filename` on the `Upload` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[year,month]` on the table `Period` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `fileName` to the `Upload` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalRows` to the `Upload` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `role` on the `User` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Upload" DROP COLUMN "filename",
ADD COLUMN     "fileName" TEXT NOT NULL,
ADD COLUMN     "totalRows" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "role",
ADD COLUMN     "role" TEXT NOT NULL;

-- DropEnum
DROP TYPE "UserRole";

-- CreateTable
CREATE TABLE "Taxpayer" (
    "id" TEXT NOT NULL,
    "taxpayerCode" TEXT NOT NULL,
    "taxpayerName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Taxpayer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RevenueType" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "RevenueType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BillingTransaction" (
    "id" TEXT NOT NULL,
    "periodId" TEXT NOT NULL,
    "taxpayerId" TEXT NOT NULL,
    "kodeBilling" TEXT NOT NULL,
    "status" TEXT,
    "tanggalBilling" TIMESTAMP(3),
    "tanggalNtpn" TIMESTAMP(3),
    "nomorNtpn" TEXT,
    "nomorDokumen" TEXT,
    "tanggalDokumen" TIMESTAMP(3),
    "jenisDokumen" TEXT,
    "totalAmount" DECIMAL(18,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BillingTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BillingDetail" (
    "id" TEXT NOT NULL,
    "billingId" TEXT NOT NULL,
    "revenueTypeId" TEXT NOT NULL,
    "amount" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "BillingDetail_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Taxpayer_taxpayerCode_key" ON "Taxpayer"("taxpayerCode");

-- CreateIndex
CREATE UNIQUE INDEX "RevenueType_code_key" ON "RevenueType"("code");

-- CreateIndex
CREATE UNIQUE INDEX "BillingTransaction_kodeBilling_key" ON "BillingTransaction"("kodeBilling");

-- CreateIndex
CREATE INDEX "BillingTransaction_periodId_idx" ON "BillingTransaction"("periodId");

-- CreateIndex
CREATE INDEX "BillingDetail_billingId_idx" ON "BillingDetail"("billingId");

-- CreateIndex
CREATE UNIQUE INDEX "Period_year_month_key" ON "Period"("year", "month");

-- AddForeignKey
ALTER TABLE "BillingTransaction" ADD CONSTRAINT "BillingTransaction_periodId_fkey" FOREIGN KEY ("periodId") REFERENCES "Period"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingTransaction" ADD CONSTRAINT "BillingTransaction_taxpayerId_fkey" FOREIGN KEY ("taxpayerId") REFERENCES "Taxpayer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingDetail" ADD CONSTRAINT "BillingDetail_billingId_fkey" FOREIGN KEY ("billingId") REFERENCES "BillingTransaction"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingDetail" ADD CONSTRAINT "BillingDetail_revenueTypeId_fkey" FOREIGN KEY ("revenueTypeId") REFERENCES "RevenueType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
