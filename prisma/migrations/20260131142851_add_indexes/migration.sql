-- CreateIndex
CREATE INDEX "shoes_category_idx" ON "shoes"("category");

-- CreateIndex
CREATE INDEX "shoes_company_idx" ON "shoes"("company");

-- CreateIndex
CREATE INDEX "shoes_color_idx" ON "shoes"("color");

-- CreateIndex
CREATE INDEX "shoes_newPrice_idx" ON "shoes"("newPrice");

-- CreateIndex
CREATE INDEX "shoes_category_newPrice_idx" ON "shoes"("category", "newPrice");

-- CreateIndex
CREATE INDEX "shoes_category_color_idx" ON "shoes"("category", "color");

-- CreateIndex
CREATE INDEX "shoes_category_company_idx" ON "shoes"("category", "company");
