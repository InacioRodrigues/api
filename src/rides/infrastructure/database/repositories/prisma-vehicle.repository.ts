import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { Vehicle } from 'src/rides/domain/entities/vehicle.entity';
import { VehicleType } from 'src/rides/domain/enums/vehicle-type.enum';
import { VehicleRepository } from 'src/rides/application/repositories/vehicle.repository';

type PrismaVehicle = NonNullable<
  Awaited<ReturnType<PrismaClient['vehicle']['findFirst']>>
>;

@Injectable()
export class PrismaVehicleRepository extends VehicleRepository {
  constructor(private readonly prisma: PrismaClient) {
    super();
  }

  async findByDriverId(driverId: string): Promise<Vehicle | null> {
    const vehicleData = await this.prisma.vehicle.findFirst({
      where: { driverId },
    });

    if (!vehicleData) {
      return null;
    }

    return this.toDomain(vehicleData);
  }

  private toDomain(prismaVehicle: PrismaVehicle): Vehicle {
    return new Vehicle({
      id: prismaVehicle.id,
      modelName: prismaVehicle.modelName,
      licensePlate: prismaVehicle.licensePlate,
      type: prismaVehicle.type as VehicleType,
      driverId: prismaVehicle.driverId,
    });
  }
}
