-- CreateTable
CREATE TABLE "public"."AllUsers" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userName" TEXT NOT NULL,

    CONSTRAINT "AllUsers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AllMsgs" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,
    "msgs" TEXT,

    CONSTRAINT "AllMsgs_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."AllMsgs" ADD CONSTRAINT "AllMsgs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."AllUsers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
