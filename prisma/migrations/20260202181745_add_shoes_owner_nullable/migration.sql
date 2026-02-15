-- AlterTable
ALTER TABLE "shoes" ADD COLUMN     "user_id" TEXT;

-- CreateIndex
CREATE INDEX "shoes_user_id_idx" ON "shoes"("user_id");

-- AddForeignKey
ALTER TABLE "shoes" ADD CONSTRAINT "shoes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
