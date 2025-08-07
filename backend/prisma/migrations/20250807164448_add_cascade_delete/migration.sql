-- DropForeignKey
ALTER TABLE "public"."forgotpassword" DROP CONSTRAINT "forgotpassword_userId_fkey";

-- AddForeignKey
ALTER TABLE "public"."forgotpassword" ADD CONSTRAINT "forgotpassword_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
