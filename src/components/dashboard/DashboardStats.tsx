import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { TrendingUp, TrendingDown, Users, Briefcase, ClipboardCheck, Clock, ChevronRight, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    label: string;
    trend: 'up' | 'down';
  };
  icon: React.ReactNode;
  description?: string;
  progress?: number;
  target?: number;
  actionLabel?: string;
  onAction?: () => void;
  index: number;
}

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(end * easeOutQuart));
      
      if (progress >= 1) {
        clearInterval(timer);
      }
    }, 16); // ~60fps

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
}

function StatCard({ 
  title, 
  value, 
  change, 
  icon, 
  description, 
  progress, 
  target, 
  actionLabel, 
  onAction, 
  index 
}: StatCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Card 
        className="relative overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer border-0 shadow-sm hover:shadow-xl group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          <div className="flex items-center space-x-2">
            <motion.div 
              className="text-muted-foreground"
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {icon}
            </motion.div>
            <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="relative z-10">
          <div className="space-y-3">
            <div className="text-3xl font-bold tracking-tight">
              {typeof value === 'number' ? (
                <AnimatedCounter end={value} />
              ) : (
                value
              )}
            </div>
            
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
            
            {progress !== undefined && target && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{progress}% of {target}</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}
            
            <div className="flex items-center justify-between">
              {change && (
                <motion.div 
                  className="flex items-center space-x-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (index * 0.1) + 0.3 }}
                >
                  <Badge 
                    variant={change.trend === 'up' ? 'default' : 'destructive'} 
                    className="text-xs font-medium"
                  >
                    {change.trend === 'up' ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    )}
                    {change.value > 0 ? '+' : ''}{change.value}%
                  </Badge>
                  <span className="text-xs text-muted-foreground">{change.label}</span>
                </motion.div>
              )}
              
              {actionLabel && onAction && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={onAction}
                >
                  {actionLabel}
                  <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
        
        {/* Decorative gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Card>
    </motion.div>
  );
}

export function DashboardStats() {
  const stats = [
    {
      title: 'Active Jobs',
      value: 12,
      change: { value: 8.2, label: 'from last month', trend: 'up' as const },
      icon: <Briefcase className="h-4 w-4" />,
      description: '3 new this week',
      progress: 75,
      target: 16,
      actionLabel: 'View Jobs',
      onAction: () => console.log('Navigate to jobs')
    },
    {
      title: 'Total Candidates',
      value: 2847,
      change: { value: 12.5, label: 'from last month', trend: 'up' as const },
      icon: <Users className="h-4 w-4" />,
      description: '156 new applications',
      progress: 85,
      target: 3000,
      actionLabel: 'View Candidates',
      onAction: () => console.log('Navigate to candidates')
    },
    {
      title: 'Pending Assessments',
      value: 23,
      change: { value: -4.1, label: 'from last week', trend: 'down' as const },
      icon: <ClipboardCheck className="h-4 w-4" />,
      description: '8 completed today',
      actionLabel: 'Review',
      onAction: () => console.log('Navigate to assessments')
    },
    {
      title: 'Avg. Time-to-Hire',
      value: '18 days',
      change: { value: -12.3, label: 'improvement', trend: 'up' as const },
      icon: <Clock className="h-4 w-4" />,
      description: '3 days faster than target',
      actionLabel: 'View Analytics',
      onAction: () => console.log('Navigate to analytics')
    }
  ];

  return (
    <motion.div 
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} index={index} />
      ))}
    </motion.div>
  );
}