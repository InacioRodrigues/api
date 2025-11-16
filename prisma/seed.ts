import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  await prisma.vehicle.deleteMany();
  await prisma.driver.deleteMany();

  const driver1 = await prisma.driver.create({
    data: {
      name: 'Carlos Silva',
      isOnline: true,
    },
  });

  const driver2 = await prisma.driver.create({
    data: {
      name: 'Mariana Costa',
      isOnline: true,
    },
  });

  await prisma.vehicle.create({
    data: {
      modelName: 'Toyota Corolla',
      licensePlate: 'ABC1234',
      type: 'STANDARD',
      driverId: driver1.id,
    },
  });

  await prisma.vehicle.create({
    data: {
      modelName: 'Mercedes-Benz C-Class',
      licensePlate: 'DEF5678',
      type: 'PREMIUM',
      driverId: driver2.id,
    },
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
