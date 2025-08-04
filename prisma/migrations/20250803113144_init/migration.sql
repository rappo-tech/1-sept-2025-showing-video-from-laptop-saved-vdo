-- CreateTable
CREATE TABLE "public"."AllDogs" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dogName" TEXT NOT NULL,
    "imgUrl" TEXT,
    "publicId" TEXT,

    CONSTRAINT "AllDogs_pkey" PRIMARY KEY ("id")
);
