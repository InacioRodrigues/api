import { Driver } from 'src/rides/domain/entities/ driver.entity';

export abstract class DriverRepository {
  abstract findOnlineDrivers(): Promise<Driver[]>;
}
