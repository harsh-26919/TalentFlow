import { 
  BarChart3, 
  Briefcase, 
  ChevronRight, 
  ClipboardList, 
  LayoutDashboard, 
  Settings, 
  Users 
} from 'lucide-react';
import { Button } from '../ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { cn } from '../ui/utils';

interface SidebarNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { 
    id: 'jobs', 
    label: 'Jobs', 
    icon: Briefcase, 
    subItems: [
      { id: 'jobs-board', label: 'Jobs Board' },
      { id: 'job-templates', label: 'Templates' },
      { id: 'archived-jobs', label: 'Archived' },
    ]
  },
  { 
    id: 'candidates', 
    label: 'Candidates', 
    icon: Users,
    subItems: [
      { id: 'candidate-list', label: 'All Candidates' },
      { id: 'candidate-kanban', label: 'Kanban Board' },
      { id: 'candidate-pool', label: 'Talent Pool' },
    ]
  },
  { 
    id: 'assessments', 
    label: 'Assessments', 
    icon: ClipboardList,
    subItems: [
      { id: 'assessment-builder', label: 'Builder' },
      { id: 'assessment-library', label: 'Library' },
      { id: 'assessment-results', label: 'Results' },
    ]
  },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function SidebarNavigation({ 
  activeSection, 
  onSectionChange, 
  isCollapsed, 
  onToggleCollapse 
}: SidebarNavigationProps) {
  return (
    <div className={cn(
      "border-r bg-sidebar transition-all duration-300",
      isCollapsed ? "w-16" : "w-64"
    )}>
      <div className="flex h-full flex-col">
        {/* Toggle Button */}
        <div className="flex justify-end p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="h-8 w-8"
          >
            <ChevronRight className={cn(
              "h-4 w-4 transition-transform",
              isCollapsed ? "rotate-0" : "rotate-180"
            )} />
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1 px-3">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id || activeSection.startsWith(item.id + '-');
            
            if (item.subItems) {
              return (
                <Collapsible key={item.id} defaultOpen={isActive}>
                  <CollapsibleTrigger asChild>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start",
                        isCollapsed ? "px-2" : "px-3"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {!isCollapsed && (
                        <>
                          <span className="ml-3">{item.label}</span>
                          <ChevronRight className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200" />
                        </>
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  {!isCollapsed && (
                    <CollapsibleContent className="space-y-1 px-6 py-1">
                      {item.subItems.map((subItem) => (
                        <Button
                          key={subItem.id}
                          variant={activeSection === subItem.id ? "secondary" : "ghost"}
                          size="sm"
                          className="w-full justify-start"
                          onClick={() => onSectionChange(subItem.id)}
                        >
                          {subItem.label}
                        </Button>
                      ))}
                    </CollapsibleContent>
                  )}
                </Collapsible>
              );
            }

            return (
              <Button
                key={item.id}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  isCollapsed ? "px-2" : "px-3"
                )}
                onClick={() => onSectionChange(item.id)}
              >
                <Icon className="h-4 w-4" />
                {!isCollapsed && <span className="ml-3">{item.label}</span>}
              </Button>
            );
          })}
        </nav>

        {/* Quick Stats (when not collapsed) */}
        {!isCollapsed && (
          <div className="p-3 border-t">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Jobs</span>
                <span>12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">New Applications</span>
                <span>48</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pending Reviews</span>
                <span>23</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}