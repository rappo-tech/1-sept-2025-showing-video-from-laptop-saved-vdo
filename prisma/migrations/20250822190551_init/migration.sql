-- CreateTable
CREATE TABLE "public"."AllBookedTickets" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userName" TEXT NOT NULL,
    "ticketSize" INTEGER NOT NULL,
    "ticketId" INTEGER NOT NULL,

    CONSTRAINT "AllBookedTickets_pkey" PRIMARY KEY ("id")
);
