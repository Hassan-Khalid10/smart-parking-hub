import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { searchCars } from '@/services/parkingService';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Car } from '@/types/parking';
import { Search, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SearchCars() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Car[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const foundCars = searchCars(query);
    setResults(foundCars);
    setHasSearched(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold mb-2">Search Cars</h1>
        <p className="text-muted-foreground">Find vehicles by license plate, owner, model, or type</p>
      </div>

      {/* Search Form */}
      <Card className="bg-gradient-card border-primary/20 shadow-card p-8">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="search">Search Query</Label>
            <Input
              id="search"
              placeholder="Enter license plate, owner name, model, or type..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-input border-border text-lg"
            />
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </form>
      </Card>

      {/* Search Results */}
      {hasSearched && (
        <Card className="bg-card border-border shadow-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Search Results</h3>
            <Badge variant="outline" className="text-lg px-4 py-1">
              {results.length} {results.length === 1 ? 'result' : 'results'}
            </Badge>
          </div>

          {results.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-lg text-muted-foreground mb-2">No vehicles found</p>
              <p className="text-sm text-muted-foreground">
                Try searching with a different query
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((car) => (
                <div
                  key={car.licensePlate}
                  className="p-6 bg-gradient-card border border-primary/20 rounded-lg hover:shadow-glow transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-2xl font-bold font-mono text-primary mb-1">
                        {car.licensePlate}
                      </h4>
                      <p className="text-muted-foreground">{car.ownerName}</p>
                    </div>
                    <Badge className="bg-accent text-accent-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      Slot {car.slotNumber}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Model</p>
                      <p className="font-semibold">{car.carModel}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-semibold">{car.carType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Color</p>
                      <p className="font-semibold">{car.color}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold">
                        Row {car.row}, Col {car.column}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">Entry Time</p>
                    <p className="text-sm font-semibold">
                      {new Date(car.entryTime).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Search Tips */}
      {!hasSearched && (
        <Card className="bg-muted/50 border-border p-6">
          <h3 className="text-lg font-semibold mb-3">Search Tips</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              Search is case-insensitive and matches partial text
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              You can search by license plate, owner name, car model, or vehicle type
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              Results show complete vehicle and location details
            </li>
          </ul>
        </Card>
      )}
    </div>
  );
}
