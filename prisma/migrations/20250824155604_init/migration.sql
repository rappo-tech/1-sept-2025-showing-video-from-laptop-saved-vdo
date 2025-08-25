-- CreateTable
CREATE TABLE "public"."AllOffice" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "officeName" TEXT NOT NULL,

    CONSTRAINT "AllOffice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AllEmployee" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "officeId" TEXT NOT NULL,
    "employeeName" TEXT NOT NULL,

    CONSTRAINT "AllEmployee_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."AllEmployee" ADD CONSTRAINT "AllEmployee_officeId_fkey" FOREIGN KEY ("officeId") REFERENCES "public"."AllOffice"("id") ON DELETE CASCADE ON UPDATE CASCADE;
