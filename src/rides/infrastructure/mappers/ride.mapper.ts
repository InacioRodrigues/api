import { Driver } from 'src/rides/domain/entities/ driver.entity';
import { Vehicle } from 'src/rides/domain/entities/vehicle.entity';
import { AvailableRideDto } from '../dtos/available-ride.dto';

export class RideMapper {
  static toDto(
    driver: Driver,
    vehicle: Vehicle,
    location: { lat: number; lng: number },
    etaMinutes: number,
    estimatedPrice: number,
  ): AvailableRideDto {
    return {
      driverName: driver.name,
      vehicleType: vehicle.type,
      location,
      etaMinutes,
      estimatedPrice,
    };
  }
}
