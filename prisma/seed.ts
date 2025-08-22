import prisma from "../lib/prisma";
export  async function main() {
await prisma.allAdmins.createMany({
data:[
{adminName:'admin11',productName:'prod13'}, 
{adminName:'admin22',productName:'prod23'}, 
{adminName:'admin32',productName:'prod3w'}, 
{adminName:'admin42',productName:'prod44'}, 
{adminName:'admin52',productName:'prod55'}, 
]
})
console.log('seed done for all admins')
await prisma.allUsers.createMany({
data:[
{userName:"user1"}, 
{userName:"user2"}, 
{userName:"user3"}, 
]
})


console.log ('seedng done  for  all users ')
}


main()
  .catch((err) => {
    console.error("❌ Error seeding:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });