import { useEffect, useState } from 'react';
import { Car, Building2, CheckCircle, Clock } from 'lucide-react';
import { StatsCard } from '@/components/StatsCard';
import { getParkingStats } from '@/services/parkingService';
import { ParkingStats } from '@/types/parking';

export default function Dashboard() {
  const [stats, setStats] = useState<ParkingStats>({
    totalSlots: 112,
    occupiedSlots: 0,
    availableSlots: 112,
    waitingQueueCount: 0,
  });

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadStats = () => {
    const currentStats = getParkingStats();
    setStats(currentStats);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Parking Dashboard</h1>
        <p className="text-muted-foreground">Real-time monitoring of City Center Parking</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Slots"
          value={stats.totalSlots}
          icon={Building2}
          gradient
        />
        <StatsCard
          title="Occupied"
          value={stats.occupiedSlots}
          icon={Car}
        />
        <StatsCard
          title="Available"
          value={stats.availableSlots}
          icon={CheckCircle}
        />
        <StatsCard
          title="Waiting Queue"
          value={stats.waitingQueueCount}
          icon={Clock}
        />
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-card p-6 rounded-xl border border-primary/20 shadow-card">
          <h3 className="text-xl font-semibold mb-4">Parking Grid</h3>
          <p className="text-muted-foreground mb-4">
            Visual representation of all parking slots organized in a 7×16 grid layout.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-success"></div>
              <span className="text-sm">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-destructive"></div>
              <span className="text-sm">Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-warning"></div>
              <span className="text-sm">Temporary</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-card p-6 rounded-xl border border-secondary/20 shadow-card">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
          <p className="text-muted-foreground mb-4">
            Navigate to key features for efficient parking management operations.
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span>Add new vehicles to parking</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span>Remove vehicles and auto-fill from queue</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-accent" />
              <span>Emergency exit with stack management</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Current Time */}
      <div className="bg-muted/50 p-4 rounded-lg text-center">
        <p className="text-sm text-muted-foreground">Current Time</p>
        <p className="text-2xl font-mono font-semibold mt-1">
          {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
