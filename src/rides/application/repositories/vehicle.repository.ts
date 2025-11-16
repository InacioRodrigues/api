import { Vehicle } from 'src/rides/domain/entities/vehicle.entity';

export abstract class VehicleRepository {
  abstract findByDriverId(driverId: string): Promise<Vehicle | null>;
}
