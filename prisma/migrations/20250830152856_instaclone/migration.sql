-- CreateTable
CREATE TABLE "public"."AllInstaUser" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userName" TEXT NOT NULL,

    CONSTRAINT "AllInstaUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AllMsgs" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,
    "msg" TEXT NOT NULL,
    "sender" TEXT NOT NULL,

    CONSTRAINT "AllMsgs_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."AllMsgs" ADD CONSTRAINT "AllMsgs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."AllInstaUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
