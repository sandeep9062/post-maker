-- AlterTable
ALTER TABLE "User" ADD COLUMN     "sessionToken" TEXT,
ADD COLUMN     "sessionTokenExpiry" TIMESTAMP(3);
