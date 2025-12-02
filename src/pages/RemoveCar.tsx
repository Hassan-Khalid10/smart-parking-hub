import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { removeCar, getSortedCars } from '@/services/parkingService';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Car } from '@/types/parking';
import { Trash2, Search } from 'lucide-react';

export default function RemoveCar() {
  const [licensePlate, setLicensePlate] = useState('');
  const [cars, setCars] = useState<Car[]>([]);
  const [searchMode, setSearchMode] = useState(false);

  const handleRemove = (plate: string) => {
    const result = removeCar(plate);

    if (result.success) {
      toast({
        title: 'Success',
        description: result.message,
      });
      setLicensePlate('');
      if (searchMode) {
        setCars(getSortedCars());
      }
    } else {
      toast({
        title: 'Error',
        description: result.message,
        variant: 'destructive',
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licensePlate) {
      toast({
        title: 'Error',
        description: 'Please enter a license plate',
        variant: 'destructive',
      });
      return;
    }
    handleRemove(licensePlate);
  };

  const loadAllCars = () => {
    setCars(getSortedCars());
    setSearchMode(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold mb-2">Remove Car</h1>
        <p className="text-muted-foreground">Remove a vehicle from the parking lot</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Remove Form */}
        <Card className="bg-gradient-card border-primary/20 shadow-card p-8">
          <h3 className="text-xl font-semibold mb-6">Quick Remove</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="licensePlate">License Plate</Label>
              <Input
                id="licensePlate"
                placeholder="ABC-1234"
                value={licensePlate}
                onChange={(e) => setLicensePlate(e.target.value.toUpperCase())}
                className="bg-input border-border"
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1 bg-destructive hover:bg-destructive/90">
                <Trash2 className="w-4 h-4 mr-2" />
                Remove Car
              </Button>
            </div>
          </form>
        </Card>

        {/* Browse and Remove */}
        <Card className="bg-gradient-card border-secondary/20 shadow-card p-8">
          <h3 className="text-xl font-semibold mb-6">Browse Parked Cars</h3>
          <p className="text-muted-foreground mb-6">
            View all currently parked vehicles and remove from the list
          </p>
          <Button onClick={loadAllCars} className="w-full bg-primary hover:bg-primary/90">
            <Search className="w-4 h-4 mr-2" />
            Show All Parked Cars
          </Button>
        </Card>
      </div>

      {/* Parked Cars Table */}
      {searchMode && cars.length > 0 && (
        <Card className="bg-card border-border shadow-card p-6">
          <h3 className="text-xl font-semibold mb-4">Currently Parked ({cars.length})</h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>License Plate</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Slot</TableHead>
                  <TableHead>Entry Time</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cars.map((car) => (
                  <TableRow key={car.licensePlate}>
                    <TableCell className="font-mono font-semibold">{car.licensePlate}</TableCell>
                    <TableCell>{car.ownerName}</TableCell>
                    <TableCell>{car.carModel}</TableCell>
                    <TableCell>{car.carType}</TableCell>
                    <TableCell className="font-semibold">{car.slotNumber}</TableCell>
                    <TableCell className="text-sm">
                      {new Date(car.entryTime).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRemove(car.licensePlate)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      )}

      {searchMode && cars.length === 0 && (
        <Card className="bg-card border-border p-8 text-center">
          <p className="text-muted-foreground">No cars currently parked</p>
        </Card>
      )}
    </div>
  );
}
