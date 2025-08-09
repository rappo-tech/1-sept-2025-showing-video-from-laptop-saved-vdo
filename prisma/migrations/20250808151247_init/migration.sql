-- CreateTable
CREATE TABLE "public"."AllPosts" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "postName" TEXT NOT NULL,

    CONSTRAINT "AllPosts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AllComments" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "postId" TEXT NOT NULL,
    "userName" TEXT NOT NULL,
    "comment" TEXT NOT NULL,

    CONSTRAINT "AllComments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."AllComments" ADD CONSTRAINT "AllComments_postId_fkey" FOREIGN KEY ("postId") REFERENCES "public"."AllPosts"("id") ON DELETE CASCADE ON UPDATE CASCADE;
