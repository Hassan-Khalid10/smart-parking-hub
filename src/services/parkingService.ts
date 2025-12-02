import { Car, ParkingSlot, ParkingStats } from '@/types/parking';

const ROWS = 7;
const COLUMNS = 16;
const TOTAL_SLOTS = ROWS * COLUMNS;

// Initialize parking grid
export const initializeParkingGrid = (): ParkingSlot[][] => {
  const grid: ParkingSlot[][] = [];
  let slotNumber = 1;

  for (let row = 0; row < ROWS; row++) {
    grid[row] = [];
    for (let col = 0; col < COLUMNS; col++) {
      grid[row][col] = {
        slotNumber,
        row: row + 1,
        column: col + 1,
        isOccupied: false,
        car: null,
      };
      slotNumber++;
    }
  }

  return grid;
};

// Get parking data from localStorage
const getParkingData = () => {
  const data = localStorage.getItem('parkingData');
  if (!data) {
    const initialGrid = initializeParkingGrid();
    localStorage.setItem('parkingData', JSON.stringify({ grid: initialGrid, waitingQueue: [] }));
    return { grid: initialGrid, waitingQueue: [] };
  }
  return JSON.parse(data);
};

// Save parking data to localStorage
const saveParkingData = (grid: ParkingSlot[][], waitingQueue: Car[]) => {
  localStorage.setItem('parkingData', JSON.stringify({ grid, waitingQueue }));
};

// Get parking statistics
export const getParkingStats = (): ParkingStats => {
  const { grid, waitingQueue } = getParkingData();
  let occupiedSlots = 0;

  grid.forEach((row: ParkingSlot[]) => {
    row.forEach((slot: ParkingSlot) => {
      if (slot.isOccupied) occupiedSlots++;
    });
  });

  return {
    totalSlots: TOTAL_SLOTS,
    occupiedSlots,
    availableSlots: TOTAL_SLOTS - occupiedSlots,
    waitingQueueCount: waitingQueue.length,
  };
};

// Get parking grid
export const getParkingGrid = (): ParkingSlot[][] => {
  const { grid } = getParkingData();
  return grid;
};

// Find next available slot
const findNextAvailableSlot = (grid: ParkingSlot[][]): ParkingSlot | null => {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      if (!grid[row][col].isOccupied) {
        return grid[row][col];
      }
    }
  }
  return null;
};

// Add car to parking
export const addCar = (carData: Omit<Car, 'slotNumber' | 'row' | 'column' | 'entryTime'>): { success: boolean; message: string; slot?: ParkingSlot } => {
  const { grid, waitingQueue } = getParkingData();
  
  // Check if car already exists
  const existingCar = grid.flat().find(slot => slot.car?.licensePlate === carData.licensePlate);
  if (existingCar) {
    return { success: false, message: 'Car with this license plate is already parked!' };
  }

  const availableSlot = findNextAvailableSlot(grid);

  if (!availableSlot) {
    // Add to waiting queue
    const newCar: Car = {
      ...carData,
      slotNumber: 0,
      row: 0,
      column: 0,
      entryTime: new Date().toISOString(),
    };
    waitingQueue.push(newCar);
    saveParkingData(grid, waitingQueue);
    return { success: true, message: 'Parking is full. Car added to waiting queue.', slot: undefined };
  }

  // Park the car
  const newCar: Car = {
    ...carData,
    slotNumber: availableSlot.slotNumber,
    row: availableSlot.row,
    column: availableSlot.column,
    entryTime: new Date().toISOString(),
  };

  grid[availableSlot.row - 1][availableSlot.column - 1].isOccupied = true;
  grid[availableSlot.row - 1][availableSlot.column - 1].car = newCar;

  saveParkingData(grid, waitingQueue);
  return { success: true, message: `Car parked successfully in slot ${availableSlot.slotNumber}`, slot: availableSlot };
};

// Remove car from parking
export const removeCar = (licensePlate: string): { success: boolean; message: string } => {
  const { grid, waitingQueue } = getParkingData();

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      const slot = grid[row][col];
      if (slot.car?.licensePlate === licensePlate) {
        slot.isOccupied = false;
        slot.car = null;

        // Move car from waiting queue to this slot
        if (waitingQueue.length > 0) {
          const nextCar = waitingQueue.shift()!;
          nextCar.slotNumber = slot.slotNumber;
          nextCar.row = slot.row;
          nextCar.column = slot.column;
          slot.isOccupied = true;
          slot.car = nextCar;
          saveParkingData(grid, waitingQueue);
          return { success: true, message: `Car ${licensePlate} removed. Car ${nextCar.licensePlate} from queue parked in slot ${slot.slotNumber}.` };
        }

        saveParkingData(grid, waitingQueue);
        return { success: true, message: `Car ${licensePlate} removed successfully from slot ${slot.slotNumber}.` };
      }
    }
  }

  return { success: false, message: 'Car not found in parking lot.' };
};

// Get all parked cars (sorted by license plate)
export const getSortedCars = (): Car[] => {
  const { grid } = getParkingData();
  const cars: Car[] = [];

  grid.forEach((row: ParkingSlot[]) => {
    row.forEach((slot: ParkingSlot) => {
      if (slot.car) cars.push(slot.car);
    });
  });

  return cars.sort((a, b) => a.licensePlate.localeCompare(b.licensePlate));
};

// Search cars
export const searchCars = (query: string): Car[] => {
  const { grid } = getParkingData();
  const cars: Car[] = [];

  grid.forEach((row: ParkingSlot[]) => {
    row.forEach((slot: ParkingSlot) => {
      if (slot.car) {
        const car = slot.car;
        if (
          car.licensePlate.toLowerCase().includes(query.toLowerCase()) ||
          car.ownerName.toLowerCase().includes(query.toLowerCase()) ||
          car.carModel.toLowerCase().includes(query.toLowerCase()) ||
          car.carType.toLowerCase().includes(query.toLowerCase())
        ) {
          cars.push(car);
        }
      }
    });
  });

  return cars;
};

// Get waiting queue
export const getWaitingQueue = (): Car[] => {
  const { waitingQueue } = getParkingData();
  return waitingQueue;
};

// Emergency exit simulation
export const emergencyExit = (licensePlate: string): { success: boolean; message: string; actions: string[] } => {
  const { grid, waitingQueue } = getParkingData();
  const actions: string[] = [];

  // Find the target car
  let targetSlot: ParkingSlot | null = null;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      if (grid[row][col].car?.licensePlate === licensePlate) {
        targetSlot = grid[row][col];
        break;
      }
    }
    if (targetSlot) break;
  }

  if (!targetSlot) {
    return { success: false, message: 'Car not found in parking lot.', actions: [] };
  }

  // Simulate blocking cars (cars after this slot in the same row)
  const blockingCars: Car[] = [];
  const targetRow = targetSlot.row - 1;
  const targetCol = targetSlot.column - 1;

  for (let col = targetCol + 1; col < COLUMNS; col++) {
    if (grid[targetRow][col].isOccupied && grid[targetRow][col].car) {
      blockingCars.push(grid[targetRow][col].car!);
      actions.push(`Temporarily moved ${grid[targetRow][col].car!.licensePlate}`);
    }
  }

  actions.push(`Emergency exit for ${licensePlate} from slot ${targetSlot.slotNumber}`);

  // Remove target car
  grid[targetRow][targetCol].isOccupied = false;
  grid[targetRow][targetCol].car = null;

  // Restore blocking cars
  blockingCars.forEach((car) => {
    actions.push(`Restored ${car.licensePlate} to original position`);
  });

  saveParkingData(grid, waitingQueue);

  return {
    success: true,
    message: `Emergency exit completed for ${licensePlate}`,
    actions,
  };
};
