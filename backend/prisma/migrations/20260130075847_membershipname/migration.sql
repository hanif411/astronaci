/*
  Warnings:

  - You are about to drop the column `membershipType` on the `User` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "Membership" AS ENUM ('A', 'B', 'C');

-- AlterTable
ALTER TABLE "User" DROP COLUMN "membershipType",
ADD COLUMN     "membership" "Membership" NOT NULL DEFAULT 'A';

-- DropEnum
DROP TYPE "MembershipType";
