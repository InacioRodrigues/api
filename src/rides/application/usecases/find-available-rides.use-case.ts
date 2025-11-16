import { Inject, Injectable } from '@nestjs/common';
import { DriverRepository } from '../repositories/driver.repository';
import { VehicleRepository } from '../repositories/vehicle.repository';
import { AvailableRideDto } from 'src/rides/infrastructure/dtos/available-ride.dto';
import { RideMapper } from 'src/rides/infrastructure/mappers/ride.mapper';

@Injectable()
export class FindAvailableRidesUseCase {
  constructor(
    @Inject('DriverRepository')
    private readonly driverRepository: DriverRepository,
    @Inject('VehicleRepository')
    private readonly vehicleRepository: VehicleRepository,
  ) {}

  async execute(): Promise<AvailableRideDto[]> {
    const onlineDrivers = await this.driverRepository.findOnlineDrivers();
    if (onlineDrivers.length === 0) {
      return [];
    }

    const availableRides = await Promise.all(
      onlineDrivers.map(async (driver) => {
        const vehicle = await this.vehicleRepository.findByDriverId(driver.id);
        if (!vehicle) return null;

        const location = this.generateRandomLocation();
        const etaMinutes = Math.floor(Math.random() * 10) + 1;
        const estimatedPrice = Math.floor(Math.random() * 30) + 15;

        return RideMapper.toDto(
          driver,
          vehicle,
          location,
          etaMinutes,
          estimatedPrice,
        );
      }),
    );

    return availableRides.filter((ride) => ride !== null);
  }

  private generateRandomLocation(): { lat: number; lng: number } {
    const baseLat = -23.55052;
    const baseLng = -46.633308;
    return {
      lat: baseLat + (Math.random() - 0.5) * 0.1,
      lng: baseLng + (Math.random() - 0.5) * 0.1,
    };
  }
}
