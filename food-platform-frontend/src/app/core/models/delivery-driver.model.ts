export interface DeliveryDriver {
  driverId: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  vehicleType: string;
  vehicleNumber: string;
  isActive?: boolean;
}
