import { VehicleType } from '../enums/vehicle-type.enum';

export class Vehicle {
  id: string;
  type: VehicleType;
  modelName: string;
  licensePlate: string;
  driverId: string;

  constructor(props: {
    id: string;
    type: VehicleType;
    modelName: string;
    licensePlate: string;
    driverId: string;
  }) {
    this.id = props.id;
    this.type = props.type;
    this.modelName = props.modelName;
    this.licensePlate = props.licensePlate;
    this.driverId = props.driverId;
  }
}
