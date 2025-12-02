import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  gradient?: boolean;
}

export const StatsCard = ({ title, value, icon: Icon, gradient }: StatsCardProps) => {
  return (
    <Card className={`p-6 ${gradient ? 'bg-gradient-card border-primary/20' : 'bg-card'} shadow-card hover:shadow-glow transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-3xl font-bold mt-2 bg-gradient-primary bg-clip-text text-transparent">{value}</h3>
        </div>
        <div className="p-3 rounded-xl bg-primary/10">
          <Icon className="w-8 h-8 text-primary" />
        </div>
      </div>
    </Card>
  );
};
