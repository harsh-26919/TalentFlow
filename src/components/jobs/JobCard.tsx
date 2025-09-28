import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { MoreHorizontal, MapPin, Clock, Users, DollarSign, Eye, Edit, Archive, Trash2 } from 'lucide-react';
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

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  status: 'active' | 'paused' | 'closed' | 'draft';
  tags: string[];
  applicants: number;
  createdAt: Date;
  description: string;
  requirements: string[];
  hiringManager: {
    name: string;
    avatar?: string;
  };
}

interface JobCardProps {
  job: Job;
  onEdit?: (job: Job) => void;
  onView?: (job: Job) => void;
  onArchive?: (job: Job) => void;
  onDelete?: (job: Job) => void;
  isDragging?: boolean;
  dragHandleProps?: any;
}

function getStatusColor(status: Job['status']) {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800 hover:bg-green-100';
    case 'paused':
      return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
    case 'closed':
      return 'bg-gray-100 text-gray-800 hover:bg-gray-100';
    case 'draft':
      return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
    default:
      return 'secondary';
  }
}

function getTypeColor(type: Job['type']) {
  switch (type) {
    case 'full-time':
      return 'default';
    case 'part-time':
      return 'secondary';
    case 'contract':
      return 'outline';
    case 'internship':
      return 'secondary';
    default:
      return 'secondary';
  }
}

export function JobCard({ 
  job, 
  onEdit, 
  onView, 
  onArchive, 
  onDelete, 
  isDragging = false,
  dragHandleProps 
}: JobCardProps) {
  const formatSalary = () => {
    if (!job.salary) return null;
    return `${job.salary.currency}${job.salary.min.toLocaleString()} - ${job.salary.currency}${job.salary.max.toLocaleString()}`;
  };

  return (
    <Card className={`hover:shadow-md transition-all duration-200 ${isDragging ? 'opacity-50 rotate-2' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1" {...dragHandleProps}>
            <div className="flex items-center space-x-2 mb-2">
              <CardTitle className="text-lg hover:text-blue-600 cursor-pointer" onClick={() => onView?.(job)}>
                {job.title}
              </CardTitle>
              <Badge className={getStatusColor(job.status)}>
                {job.status}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{formatDistanceToNow(job.createdAt, { addSuffix: true })}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{job.applicants} applicants</span>
              </div>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onView?.(job)}>
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit?.(job)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit Job
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onArchive?.(job)}>
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDelete?.(job)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Job Type and Salary */}
          <div className="flex items-center justify-between">
            <Badge variant={getTypeColor(job.type)} className="capitalize">
              {job.type.replace('-', ' ')}
            </Badge>
            {job.salary && (
              <div className="flex items-center space-x-1 text-sm font-medium">
                <DollarSign className="w-4 h-4" />
                <span>{formatSalary()}</span>
              </div>
            )}
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {job.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {job.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{job.tags.length - 3} more
              </Badge>
            )}
          </div>
          
          {/* Description Preview */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {job.description}
          </p>
          
          {/* Hiring Manager */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center space-x-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={job.hiringManager.avatar} alt={job.hiringManager.name} />
                <AvatarFallback className="text-xs">
                  {job.hiringManager.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">
                {job.hiringManager.name}
              </span>
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onView?.(job)}
            >
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}