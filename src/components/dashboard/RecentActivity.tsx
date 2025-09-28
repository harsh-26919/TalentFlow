import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { motion } from 'motion/react';
import { ChevronRight, FileText, BarChart3, MessageCircle, CheckCircle, XCircle } from 'lucide-react';
// Simple time ago function to replace date-fns
function formatDistanceToNow(date: Date, options?: { addSuffix?: boolean }) {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  let result = '';
  if (diffInDays > 0) {
    result = `${diffInDays} day${diffInDays > 1 ? 's' : ''}`;
  } else if (diffInHours > 0) {
    result = `${diffInHours} hour${diffInHours > 1 ? 's' : ''}`;
  } else if (diffInMinutes > 0) {
    result = `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''}`;
  } else {
    result = 'just now';
  }

  return options?.addSuffix ? `${result} ago` : result;
}

interface ActivityItem {
  id: string;
  type: 'application' | 'assessment' | 'interview' | 'hire' | 'reject';
  candidateName: string;
  candidateAvatar?: string;
  jobTitle: string;
  timestamp: Date;
  status?: string;
}

const mockActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'application',
    candidateName: 'Sarah Johnson',
    jobTitle: 'Senior Frontend Developer',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
  },
  {
    id: '2',
    type: 'assessment',
    candidateName: 'Michael Chen',
    jobTitle: 'Backend Engineer',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'completed'
  },
  {
    id: '3',
    type: 'interview',
    candidateName: 'Emily Rodriguez',
    jobTitle: 'Product Designer',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    status: 'scheduled'
  },
  {
    id: '4',
    type: 'hire',
    candidateName: 'David Kim',
    jobTitle: 'DevOps Engineer',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
  },
  {
    id: '5',
    type: 'application',
    candidateName: 'Lisa Thompson',
    jobTitle: 'UX Researcher',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  }
];

function getActivityIcon(type: ActivityItem['type']) {
  switch (type) {
    case 'application':
      return <FileText className="h-4 w-4 text-blue-500" />;
    case 'assessment':
      return <BarChart3 className="h-4 w-4 text-purple-500" />;
    case 'interview':
      return <MessageCircle className="h-4 w-4 text-orange-500" />;
    case 'hire':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'reject':
      return <XCircle className="h-4 w-4 text-red-500" />;
    default:
      return <FileText className="h-4 w-4 text-gray-500" />;
  }
}

function getActivityText(activity: ActivityItem) {
  switch (activity.type) {
    case 'application':
      return `Applied for ${activity.jobTitle}`;
    case 'assessment':
      return `${activity.status === 'completed' ? 'Completed' : 'Started'} assessment for ${activity.jobTitle}`;
    case 'interview':
      return `Interview ${activity.status === 'scheduled' ? 'scheduled' : 'completed'} for ${activity.jobTitle}`;
    case 'hire':
      return `Hired for ${activity.jobTitle}`;
    case 'reject':
      return `Application rejected for ${activity.jobTitle}`;
    default:
      return `Activity for ${activity.jobTitle}`;
  }
}

function getStatusBadge(activity: ActivityItem) {
  switch (activity.type) {
    case 'application':
      return <Badge variant="secondary">New</Badge>;
    case 'assessment':
      return <Badge variant={activity.status === 'completed' ? 'default' : 'outline'}>
        {activity.status === 'completed' ? 'Completed' : 'In Progress'}
      </Badge>;
    case 'interview':
      return <Badge variant="secondary">Interview</Badge>;
    case 'hire':
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Hired</Badge>;
    case 'reject':
      return <Badge variant="destructive">Rejected</Badge>;
    default:
      return null;
  }
}

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <span>Recent Activity</span>
            <Badge variant="secondary" className="ml-2">
              {mockActivities.length}
            </Badge>
          </CardTitle>
          <Button variant="outline" size="sm" className="group">
            View All
            <ChevronRight className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1" />
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-1">
            {mockActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (index * 0.1), duration: 0.3 }}
                whileHover={{ scale: 1.02, backgroundColor: 'hsl(var(--muted))' }}
                className="flex items-start space-x-3 p-4 cursor-pointer transition-all duration-200 hover:shadow-sm"
              >
                <div className="flex-shrink-0 relative">
                  <Avatar className="h-9 w-9 ring-2 ring-background">
                    <AvatarImage src={activity.candidateAvatar} alt={activity.candidateName} />
                    <AvatarFallback className="text-xs font-medium">
                      {activity.candidateName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 p-1 bg-background rounded-full shadow-sm">
                    {getActivityIcon(activity.type)}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {activity.candidateName}
                    </p>
                    <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                      {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground truncate mr-2">
                      {getActivityText(activity)}
                    </p>
                    {getStatusBadge(activity)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="p-4 border-t">
            <Button variant="ghost" className="w-full text-sm text-muted-foreground hover:text-foreground">
              Load More Activities
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}