-- CreateTable
CREATE TABLE "public"."AllHotels" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "hotelName" TEXT NOT NULL,
    "roomsLeft" INTEGER NOT NULL,

    CONSTRAINT "AllHotels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."BookedUser" (
    "id" TEXT NOT NULL,
    "hotelId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userName" TEXT NOT NULL,
    "roomBooked" INTEGER NOT NULL,

    CONSTRAINT "BookedUser_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."BookedUser" ADD CONSTRAINT "BookedUser_hotelId_fkey" FOREIGN KEY ("hotelId") REFERENCES "public"."AllHotels"("id") ON DELETE CASCADE ON UPDATE CASCADE;
