import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { FindAvailableRidesUseCase } from 'src/rides/application/usecases/find-available-rides.use-case';
import { AvailableRideDto } from '../dtos/available-ride.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Rides')
@ApiBearerAuth()
@Controller('rides')
export class RidesController {
  constructor(
    private readonly findAvailableRidesUseCase: FindAvailableRidesUseCase,
  ) {}

  @Get('available')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all available rides in real-time' })
  @ApiResponse({
    status: 200,
    description: 'A list of available rides.',
    type: [AvailableRideDto],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized.' })
  async findAvailable(): Promise<AvailableRideDto[]> {
    return this.findAvailableRidesUseCase.execute();
  }
}
