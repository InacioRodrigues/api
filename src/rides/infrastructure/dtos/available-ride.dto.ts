import { ApiProperty } from '@nestjs/swagger';
import { VehicleType } from 'src/rides/domain/enums/vehicle-type.enum';

class LocationDto {
  @ApiProperty({ example: -23.55052 })
  lat: number;

  @ApiProperty({ example: -46.633308 })
  lng: number;
}

export class AvailableRideDto {
  @ApiProperty({ example: 'Carlos Silva' })
  driverName: string;

  @ApiProperty({ enum: VehicleType, example: VehicleType.STANDARD })
  vehicleType: string;

  @ApiProperty({ type: LocationDto })
  location: LocationDto;

  @ApiProperty({ example: 25.5 })
  estimatedPrice: number;

  @ApiProperty({ example: 5 })
  etaMinutes: number;
}
