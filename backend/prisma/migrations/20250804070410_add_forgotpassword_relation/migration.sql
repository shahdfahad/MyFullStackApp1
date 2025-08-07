/*
  Warnings:

  - You are about to drop the `ForgotPassword` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "ForgotPassword";

-- CreateTable
CREATE TABLE "forgotpassword" (
    "id" SERIAL NOT NULL,
    "token" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "forgotpassword_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "forgotpassword_token_key" ON "forgotpassword"("token");

-- AddForeignKey
ALTER TABLE "forgotpassword" ADD CONSTRAINT "forgotpassword_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
