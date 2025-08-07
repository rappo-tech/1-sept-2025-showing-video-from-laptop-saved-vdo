-- CreateTable
CREATE TABLE "public"."AllUsers" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userName" TEXT NOT NULL,

    CONSTRAINT "AllUsers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."UserInbox" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" TEXT NOT NULL,
    "senderName" TEXT NOT NULL,
    "msg" TEXT NOT NULL,

    CONSTRAINT "UserInbox_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."UserSentbox" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" TEXT NOT NULL,
    "reciverName" TEXT NOT NULL,
    "msg" TEXT NOT NULL,

    CONSTRAINT "UserSentbox_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."UserInbox" ADD CONSTRAINT "UserInbox_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."AllUsers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."UserSentbox" ADD CONSTRAINT "UserSentbox_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."AllUsers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
