import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { getSortedCars } from '@/services/parkingService';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Car } from '@/types/parking';
import { SortAsc, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function SortedCars() {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = () => {
    const sortedCars = getSortedCars();
    setCars(sortedCars);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <SortAsc className="w-10 h-10 text-primary" />
            Sorted View
          </h1>
          <p className="text-muted-foreground">
            Binary Search Tree (BST) in-order traversal - sorted by license plate
          </p>
        </div>
        <Button onClick={loadCars} variant="outline" className="border-primary/50">
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Info Card */}
      <Card className="bg-gradient-card border-primary/20 shadow-card p-6">
        <h3 className="text-lg font-semibold mb-3">BST In-Order Traversal</h3>
        <p className="text-muted-foreground mb-4">
          This view simulates a Binary Search Tree in-order traversal, displaying all vehicles
          sorted alphabetically by their license plates. This data structure enables O(log n)
          search complexity for efficient vehicle lookup.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <Badge variant="outline" className="bg-primary/10">
            Total Cars: {cars.length}
          </Badge>
          <Badge variant="outline" className="bg-accent/10">
            Sorted: A → Z
          </Badge>
        </div>
      </Card>

      {/* Sorted Cars Table */}
      <Card className="bg-card border-border shadow-card p-6">
        {cars.length === 0 ? (
          <div className="text-center py-12">
            <SortAsc className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-lg text-muted-foreground">No cars currently parked</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>License Plate</TableHead>
                  <TableHead>Owner Name</TableHead>
                  <TableHead>Car Model</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Color</TableHead>
                  <TableHead>Slot</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Entry Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cars.map((car, index) => (
                  <TableRow
                    key={car.licensePlate}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-mono text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </TableCell>
                    <TableCell className="font-mono font-bold text-primary">
                      {car.licensePlate}
                    </TableCell>
                    <TableCell className="font-semibold">{car.ownerName}</TableCell>
                    <TableCell>{car.carModel}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{car.carType}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded-full border border-border"
                          style={{
                            backgroundColor:
                              car.color.toLowerCase() === 'white'
                                ? '#ffffff'
                                : car.color.toLowerCase() === 'black'
                                ? '#000000'
                                : car.color.toLowerCase() === 'red'
                                ? '#ef4444'
                                : car.color.toLowerCase() === 'blue'
                                ? '#3b82f6'
                                : car.color.toLowerCase() === 'grey' || car.color.toLowerCase() === 'gray'
                                ? '#6b7280'
                                : car.color.toLowerCase() === 'green'
                                ? '#22c55e'
                                : car.color.toLowerCase() === 'yellow'
                                ? '#eab308'
                                : '#a1a1aa',
                          }}
                        ></div>
                        <span>{car.color}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold text-accent">
                      {car.slotNumber}
                    </TableCell>
                    <TableCell className="text-sm">
                      R{car.row}, C{car.column}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(car.entryTime).toLocaleDateString()}{' '}
                      {new Date(car.entryTime).toLocaleTimeString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      {/* Algorithm Info */}
      <Card className="bg-muted/50 border-border p-6">
        <h3 className="text-lg font-semibold mb-3">Algorithm: In-Order BST Traversal</h3>
        <div className="space-y-2 text-sm text-muted-foreground font-mono">
          <p>1. Traverse left subtree</p>
          <p>2. Visit current node</p>
          <p>3. Traverse right subtree</p>
          <p className="pt-2 text-accent">Result: Sorted ascending order</p>
        </div>
      </Card>
    </div>
  );
}
