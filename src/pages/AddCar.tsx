import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { addCar } from '@/services/parkingService';
import { Car } from '@/types/parking';

const carTypes = ['Sedan', 'SUV', 'Hatchback', 'Pickup', 'Hybrid/Electric'] as const;
const colors = ['White', 'Black', 'Grey', 'Red', 'Blue', 'Silver', 'Green', 'Yellow', 'Custom'];

export default function AddCar() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    licensePlate: '',
    ownerName: '',
    carModel: '',
    carType: '' as Car['carType'],
    color: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.licensePlate || !formData.ownerName || !formData.carModel || !formData.carType || !formData.color) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    const result = addCar(formData);

    if (result.success) {
      toast({
        title: 'Success',
        description: result.message,
      });
      
      setFormData({
        licensePlate: '',
        ownerName: '',
        carModel: '',
        carType: '' as Car['carType'],
        color: '',
        notes: '',
      });

      setTimeout(() => navigate('/parking-grid'), 1500);
    } else {
      toast({
        title: 'Error',
        description: result.message,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold mb-2">Add New Car</h1>
        <p className="text-muted-foreground">Enter vehicle details to assign a parking slot</p>
      </div>

      <Card className="max-w-2xl bg-gradient-card border-primary/20 shadow-card p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* License Plate */}
          <div className="space-y-2">
            <Label htmlFor="licensePlate">License Plate *</Label>
            <Input
              id="licensePlate"
              placeholder="ABC-1234"
              value={formData.licensePlate}
              onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value.toUpperCase() })}
              className="bg-input border-border"
              required
            />
          </div>

          {/* Owner Name */}
          <div className="space-y-2">
            <Label htmlFor="ownerName">Owner Name *</Label>
            <Input
              id="ownerName"
              placeholder="John Doe"
              value={formData.ownerName}
              onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
              className="bg-input border-border"
              required
            />
          </div>

          {/* Car Model */}
          <div className="space-y-2">
            <Label htmlFor="carModel">Car Model *</Label>
            <Input
              id="carModel"
              placeholder="Honda Civic"
              value={formData.carModel}
              onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
              className="bg-input border-border"
              required
            />
          </div>

          {/* Car Type */}
          <div className="space-y-2">
            <Label htmlFor="carType">Car Type *</Label>
            <Select
              value={formData.carType}
              onValueChange={(value) => setFormData({ ...formData, carType: value as Car['carType'] })}
            >
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="Select car type" />
              </SelectTrigger>
              <SelectContent>
                {carTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Color */}
          <div className="space-y-2">
            <Label htmlFor="color">Color *</Label>
            <Select
              value={formData.color}
              onValueChange={(value) => setFormData({ ...formData, color: value })}
            >
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="Select color" />
              </SelectTrigger>
              <SelectContent>
                {colors.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Optional notes about the vehicle..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="bg-input border-border min-h-[100px]"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 shadow-glow">
              Park Vehicle
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/')}
              className="border-border"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
