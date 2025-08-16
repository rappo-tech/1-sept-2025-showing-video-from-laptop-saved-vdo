import prisma from "../lib/prisma";
export async function main() {
await prisma.allHotels.createMany({
data:[
{hotelName:"hotel one",roomsLeft:100}, 
{hotelName:"hotel two",roomsLeft:100}, 
{hotelName:"hotel three",roomsLeft:100}, 
{hotelName:"hotel four ",roomsLeft:100}, 
{hotelName:"hotel five",roomsLeft:100},
]
})
console.log('data seed ')
}
main()
  .catch((err) => {
    console.error("❌ Error seeding:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });