-- CreateTable
CREATE TABLE "public"."AllPost" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,
    "post" TEXT NOT NULL,

    CONSTRAINT "AllPost_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."AllPost" ADD CONSTRAINT "AllPost_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."AllInstaUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
