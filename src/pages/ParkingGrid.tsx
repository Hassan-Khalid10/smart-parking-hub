import { useEffect, useState } from 'react';
import { getParkingGrid } from '@/services/parkingService';
import { ParkingSlot } from '@/types/parking';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Car } from 'lucide-react';

export default function ParkingGrid() {
  const [grid, setGrid] = useState<ParkingSlot[][]>([]);
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);

  useEffect(() => {
    loadGrid();
    const interval = setInterval(loadGrid, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadGrid = () => {
    const currentGrid = getParkingGrid();
    setGrid(currentGrid);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold mb-2">Parking Grid</h1>
        <p className="text-muted-foreground">7 Rows × 16 Columns | Total 112 Slots</p>
      </div>

      {/* Legend */}
      <div className="flex gap-6 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-success"></div>
          <span className="text-sm font-medium">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-destructive"></div>
          <span className="text-sm font-medium">Occupied</span>
        </div>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {grid.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-2 mb-2">
              <div className="w-12 flex items-center justify-center font-mono font-semibold text-muted-foreground">
                R{rowIndex + 1}
              </div>
              {row.map((slot) => (
                <button
                  key={slot.slotNumber}
                  onClick={() => setSelectedSlot(slot)}
                  className={`
                    w-16 h-16 rounded-lg font-mono text-xs font-semibold
                    transition-all duration-200 hover:scale-105 hover:shadow-glow
                    animate-slot-appear
                    ${
                      slot.isOccupied
                        ? 'bg-destructive text-destructive-foreground'
                        : 'bg-success text-success-foreground'
                    }
                  `}
                  style={{ animationDelay: `${(rowIndex * 16 + (slot.column - 1)) * 10}ms` }}
                >
                  {slot.slotNumber}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Slot Details Dialog */}
      <Dialog open={!!selectedSlot} onOpenChange={() => setSelectedSlot(null)}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Car className="w-5 h-5 text-primary" />
              Slot {selectedSlot?.slotNumber} Details
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Row</p>
                <p className="text-lg font-semibold">{selectedSlot?.row}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Column</p>
                <p className="text-lg font-semibold">{selectedSlot?.column}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Status</p>
              <Badge variant={selectedSlot?.isOccupied ? 'destructive' : 'default'}>
                {selectedSlot?.isOccupied ? 'Occupied' : 'Available'}
              </Badge>
            </div>

            {selectedSlot?.car && (
              <div className="space-y-3 pt-4 border-t border-border">
                <h4 className="font-semibold text-primary">Vehicle Information</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">License Plate</p>
                    <p className="font-mono font-semibold">{selectedSlot.car.licensePlate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Owner</p>
                    <p className="font-semibold">{selectedSlot.car.ownerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Model</p>
                    <p className="font-semibold">{selectedSlot.car.carModel}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-semibold">{selectedSlot.car.carType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Color</p>
                    <p className="font-semibold">{selectedSlot.car.color}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Entry Time</p>
                    <p className="font-semibold text-sm">
                      {new Date(selectedSlot.car.entryTime).toLocaleString()}
                    </p>
                  </div>
                </div>

                {selectedSlot.car.notes && (
                  <div>
                    <p className="text-sm text-muted-foreground">Notes</p>
                    <p className="text-sm">{selectedSlot.car.notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
