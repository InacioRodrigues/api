import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { DriverRepository } from 'src/rides/application/repositories/driver.repository';
import { Driver } from 'src/rides/domain/entities/ driver.entity';

@Injectable()
export class PrismaDriverRepository extends DriverRepository {
  constructor(private readonly prisma: PrismaClient) {
    super();
  }

  async findOnlineDrivers(): Promise<Driver[]> {
    const driversData = await this.prisma.driver.findMany({
      where: { isOnline: true },
    });
    return driversData.map(
      (driver) =>
        new Driver({
          id: driver.id,
          name: driver.name,
          isOnline: driver.isOnline,
        }),
    );
  }
}
