-- CreateTable
CREATE TABLE "public"."AllChannels" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "channelName" TEXT NOT NULL,

    CONSTRAINT "AllChannels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AllJoinPeople" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "channelId" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "isMember" BOOLEAN NOT NULL DEFAULT false,
    "isModerator" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "AllJoinPeople_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AllMsg" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "channelId" TEXT NOT NULL,
    "msg" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "isMember" BOOLEAN NOT NULL DEFAULT false,
    "isModerator" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "AllMsg_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."AllJoinPeople" ADD CONSTRAINT "AllJoinPeople_channelId_fkey" FOREIGN KEY ("channelId") REFERENCES "public"."AllChannels"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."AllMsg" ADD CONSTRAINT "AllMsg_channelId_fkey" FOREIGN KEY ("channelId") REFERENCES "public"."AllChannels"("id") ON DELETE CASCADE ON UPDATE CASCADE;
