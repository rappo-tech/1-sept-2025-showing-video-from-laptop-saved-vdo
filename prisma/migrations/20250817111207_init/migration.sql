-- CreateTable
CREATE TABLE "public"."AllServiceProviders" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "serviceName" TEXT NOT NULL,
    "serviceAdmin" TEXT NOT NULL,

    CONSTRAINT "AllServiceProviders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Chats" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "providerId" TEXT NOT NULL,
    "sender" TEXT NOT NULL,
    "msg" TEXT NOT NULL,

    CONSTRAINT "Chats_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Chats" ADD CONSTRAINT "Chats_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "public"."AllServiceProviders"("id") ON DELETE CASCADE ON UPDATE CASCADE;
