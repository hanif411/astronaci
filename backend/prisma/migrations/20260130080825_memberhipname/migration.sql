/*
  Warnings:

  - You are about to drop the column `membership` on the `User` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "MembershipType" AS ENUM ('A', 'B', 'C');

-- AlterTable
ALTER TABLE "User" DROP COLUMN "membership",
ADD COLUMN     "membershipType" "MembershipType" NOT NULL DEFAULT 'A';

-- DropEnum
DROP TYPE "Membership";
