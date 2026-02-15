-- DropIndex
DROP INDEX "shoes_category_color_idx";

-- DropIndex
DROP INDEX "shoes_category_company_idx";

-- DropIndex
DROP INDEX "shoes_category_idx";

-- DropIndex
DROP INDEX "shoes_category_newPrice_idx";

-- DropIndex
DROP INDEX "shoes_color_idx";

-- DropIndex
DROP INDEX "shoes_company_idx";

-- DropIndex
DROP INDEX "shoes_newPrice_idx";

-- CreateTable
CREATE TABLE "Cart" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "shoe_id" TEXT NOT NULL,

    CONSTRAINT "Cart_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Cart_user_id_idx" ON "Cart"("user_id");

-- CreateIndex
CREATE INDEX "Cart_shoe_id_idx" ON "Cart"("shoe_id");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "shoes_id_idx" ON "shoes"("id");

-- AddForeignKey
ALTER TABLE "Cart" ADD CONSTRAINT "Cart_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cart" ADD CONSTRAINT "Cart_shoe_id_fkey" FOREIGN KEY ("shoe_id") REFERENCES "shoes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
