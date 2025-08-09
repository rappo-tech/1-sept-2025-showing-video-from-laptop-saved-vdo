import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  await prisma.allPosts.createMany({
    data: [
      { postName: "First Post" },
      { postName: "Second Post" },
      { postName: "Third Post" }, 
       { postName: "four Post" }, 
    ]
  });
}

main()
  .then(() => console.log("✅ Seeded AllPosts successfully"))
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
