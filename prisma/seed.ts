import prisma from "../lib/prisma";
export  async function main() {
  await prisma.allServiceProviders.createMany({
  data:[
    {serviceName:'serviceX',serviceAdmin:'admin1'}, 
      {serviceName:'servicey',serviceAdmin:'admin2'},   {serviceName:'serviceC',serviceAdmin:'admin6'}, 
        {serviceName:'servicez',serviceAdmin:'admin3'}, 
          {serviceName:'serviceA',serviceAdmin:'admin4'}, 
            {serviceName:'serviceB',serviceAdmin:'admin5'}, 
  ]
  })
console.log ('seedng done ')
}



main()
  .catch((err) => {
    console.error("❌ Error seeding:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });