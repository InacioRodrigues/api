import { Module } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { RidesController } from './controllers/rides.controller';
import { FindAvailableRidesUseCase } from 'src/rides/application/usecases/find-available-rides.use-case';
import { PrismaDriverRepository } from './database/repositories/prisma-driver.repository';
import { PrismaVehicleRepository } from './database/repositories/prisma-vehicle.repository';

@Module({
  controllers: [RidesController],
  providers: [
    PrismaClient,
    FindAvailableRidesUseCase,
    {
      provide: 'DriverRepository',
      useClass: PrismaDriverRepository,
    },
    {
      provide: 'VehicleRepository',
      useClass: PrismaVehicleRepository,
    },
  ],
})
export class RidesModule {}
