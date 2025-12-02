export interface Car {
  licensePlate: string;
  ownerName: string;
  carModel: string;
  carType: 'Sedan' | 'SUV' | 'Hatchback' | 'Pickup' | 'Hybrid/Electric';
  color: string;
  slotNumber: number;
  row: number;
  column: number;
  entryTime: string;
  notes?: string;
}

export interface ParkingSlot {
  slotNumber: number;
  row: number;
  column: number;
  isOccupied: boolean;
  car: Car | null;
}

export interface ParkingStats {
  totalSlots: number;
  occupiedSlots: number;
  availableSlots: number;
  waitingQueueCount: number;
}
