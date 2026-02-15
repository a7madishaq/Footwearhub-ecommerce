/*
  Warnings:

  - Made the column `user_id` on table `shoes` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "shoes" DROP CONSTRAINT "shoes_user_id_fkey";

-- AlterTable
ALTER TABLE "shoes" ALTER COLUMN "user_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "shoes" ADD CONSTRAINT "shoes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
