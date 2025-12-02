import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { emergencyExit } from '@/services/parkingService';
import { AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Emergency() {
  const [licensePlate, setLicensePlate] = useState('');
  const [actions, setActions] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleEmergencyExit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!licensePlate) {
      toast({
        title: 'Error',
        description: 'Please enter a license plate',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);
    setActions([]);

    // Simulate step-by-step processing
    const result = emergencyExit(licensePlate);

    if (result.success) {
      for (let i = 0; i < result.actions.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        setActions((prev) => [...prev, result.actions[i]]);
      }

      toast({
        title: 'Emergency Exit Complete',
        description: result.message,
      });
    } else {
      toast({
        title: 'Error',
        description: result.message,
        variant: 'destructive',
      });
    }

    setIsProcessing(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          <AlertTriangle className="w-10 h-10 text-warning animate-pulse-glow" />
          Emergency Exit
        </h1>
        <p className="text-muted-foreground">
          Fast-track vehicle removal with stack-based temporary movement
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Emergency Form */}
        <Card className="bg-gradient-card border-warning/20 shadow-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-warning/10">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
            <h3 className="text-xl font-semibold">Initiate Emergency Exit</h3>
          </div>

          <form onSubmit={handleEmergencyExit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="licensePlate">Target License Plate</Label>
              <Input
                id="licensePlate"
                placeholder="ABC-1234"
                value={licensePlate}
                onChange={(e) => setLicensePlate(e.target.value.toUpperCase())}
                className="bg-input border-border"
                disabled={isProcessing}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-warning text-warning-foreground hover:bg-warning/90 font-semibold"
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : 'Execute Emergency Exit'}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <p className="text-sm text-warning font-medium mb-2">How it works:</p>
            <ol className="text-sm space-y-1 text-muted-foreground list-decimal list-inside">
              <li>Identify blocking vehicles</li>
              <li>Temporarily move blocking cars (stack)</li>
              <li>Remove target vehicle</li>
              <li>Restore blocking cars to positions</li>
            </ol>
          </div>
        </Card>

        {/* Process Log */}
        <Card className="bg-card border-border shadow-card p-8">
          <h3 className="text-xl font-semibold mb-6">Emergency Process Log</h3>

          {actions.length === 0 && !isProcessing && (
            <div className="text-center py-12">
              <AlertTriangle className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No emergency exit in progress</p>
            </div>
          )}

          {isProcessing && actions.length === 0 && (
            <div className="text-center py-12">
              <div className="animate-pulse-glow w-16 h-16 rounded-full bg-warning/20 mx-auto mb-4"></div>
              <p className="text-muted-foreground">Initializing emergency protocol...</p>
            </div>
          )}

          {actions.length > 0 && (
            <div className="space-y-3">
              {actions.map((action, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Badge variant="outline" className="mt-0.5">
                    {index + 1}
                  </Badge>
                  <p className="text-sm flex-1">{action}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Info Section */}
      <Card className="bg-gradient-card border-primary/20 shadow-card p-6">
        <h3 className="text-lg font-semibold mb-4">Stack-Based Emergency System</h3>
        <p className="text-muted-foreground mb-4">
          This feature uses a Last-In-First-Out (LIFO) stack data structure to efficiently manage
          temporary vehicle movements during emergency situations.
        </p>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span>Stack Push: Move blocking cars</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent"></div>
            <span>Stack Pop: Restore cars</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
