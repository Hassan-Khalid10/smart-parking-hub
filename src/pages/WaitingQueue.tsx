import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { getWaitingQueue } from '@/services/parkingService';
import { Car } from '@/types/parking';
import { Clock, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function WaitingQueue() {
  const [queue, setQueue] = useState<Car[]>([]);

  useEffect(() => {
    loadQueue();
    const interval = setInterval(loadQueue, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadQueue = () => {
    const currentQueue = getWaitingQueue();
    setQueue(currentQueue);
  };

  const getWaitingTime = (entryTime: string) => {
    const now = new Date();
    const entry = new Date(entryTime);
    const diffMs = now.getTime() - entry.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 60) return `${diffMins} min`;
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Clock className="w-10 h-10 text-warning" />
            Waiting Queue
          </h1>
          <p className="text-muted-foreground">
            FIFO queue management - cars waiting for available slots
          </p>
        </div>
        <Button onClick={loadQueue} variant="outline" className="border-warning/50">
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Queue Stats */}
      <Card className="bg-gradient-card border-warning/20 shadow-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Queue Status</p>
            <h3 className="text-3xl font-bold">
              {queue.length} {queue.length === 1 ? 'Vehicle' : 'Vehicles'} Waiting
            </h3>
          </div>
          <div className="p-4 rounded-xl bg-warning/10">
            <Clock className="w-12 h-12 text-warning" />
          </div>
        </div>
      </Card>

      {/* Queue Info */}
      <Card className="bg-muted/50 border-border p-6">
        <h3 className="text-lg font-semibold mb-3">Queue Algorithm: FIFO</h3>
        <p className="text-muted-foreground mb-4">
          First-In-First-Out (FIFO) queue ensures fair parking slot allocation. When a slot becomes
          available, the vehicle that has been waiting longest gets priority.
        </p>
        <div className="flex gap-4 text-sm">
          <Badge variant="outline" className="bg-accent/10">
            Enqueue: Add to rear
          </Badge>
          <Badge variant="outline" className="bg-primary/10">
            Dequeue: Remove from front
          </Badge>
        </div>
      </Card>

      {/* Queue List */}
      <Card className="bg-card border-border shadow-card p-6">
        <h3 className="text-xl font-semibold mb-6">Current Queue</h3>

        {queue.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-lg text-muted-foreground mb-2">Queue is empty</p>
            <p className="text-sm text-muted-foreground">
              No vehicles are currently waiting for parking slots
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {queue.map((car, index) => (
              <div
                key={car.licensePlate}
                className="p-6 bg-gradient-card border border-warning/20 rounded-lg hover:shadow-glow transition-all duration-200 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Badge className="text-lg px-4 py-2 bg-warning text-warning-foreground">
                      #{index + 1}
                    </Badge>
                    <div>
                      <h4 className="text-2xl font-bold font-mono text-primary">
                        {car.licensePlate}
                      </h4>
                      <p className="text-muted-foreground">{car.ownerName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Waiting Time</p>
                    <p className="text-xl font-bold text-warning">
                      {getWaitingTime(car.entryTime)}
                    </p>
                  </div>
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
                    <p className="text-sm text-muted-foreground">Added to Queue</p>
                    <p className="text-sm font-semibold">
                      {new Date(car.entryTime).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
