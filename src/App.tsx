import { useState, useEffect } from 'react';
import { TopNavigation } from './components/layout/TopNavigation';
import { SidebarNavigation } from './components/layout/SidebarNavigation';
import { DashboardStats } from './components/dashboard/DashboardStats';
import { RecentActivity } from './components/dashboard/RecentActivity';
import { JobCard } from './components/jobs/JobCard';
import { KanbanBoard } from './components/candidates/KanbanBoard';
import { SearchAndFilters } from './components/shared/SearchAndFilters';
import { AssessmentBuilder } from './components/assessments/AssessmentBuilder';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Skeleton } from './components/ui/skeleton';
import { Sheet, SheetContent, SheetTrigger } from './components/ui/sheet';
import { useMockData } from './hooks/useMockData';
import { Plus, Settings as SettingsIcon, Calendar, Users, Briefcase, Menu } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const [isMobile, setIsMobile] = useState(false);

  const { jobs, candidates, loading, updateJobStatus, updateCandidateStage, deleteJob, addJob } = useMockData();

  // Mobile detection
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarCollapsed(true);
      }
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Theme management
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleThemeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleFilterChange = (key: string, value: any) => {
    setActiveFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    setActiveFilters({});
    setSearchValue('');
  };

  // Filter definitions for different sections
  const jobFilters = [
    {
      key: 'status',
      label: 'Status',
      type: 'select' as const,
      options: [
        { value: 'active', label: 'Active' },
        { value: 'paused', label: 'Paused' },
        { value: 'closed', label: 'Closed' },
        { value: 'draft', label: 'Draft' }
      ]
    },
    {
      key: 'type',
      label: 'Job Type',
      type: 'select' as const,
      options: [
        { value: 'full-time', label: 'Full-time' },
        { value: 'part-time', label: 'Part-time' },
        { value: 'contract', label: 'Contract' },
        { value: 'internship', label: 'Internship' }
      ]
    },
    {
      key: 'tags',
      label: 'Skills',
      type: 'multiselect' as const,
      options: [
        { value: 'react', label: 'React' },
        { value: 'typescript', label: 'TypeScript' },
        { value: 'python', label: 'Python' },
        { value: 'figma', label: 'Figma' },
        { value: 'aws', label: 'AWS' }
      ]
    }
  ];

  const candidateFilters = [
    {
      key: 'stage',
      label: 'Stage',
      type: 'select' as const,
      options: [
        { value: 'applied', label: 'Applied' },
        { value: 'screen', label: 'Screening' },
        { value: 'tech', label: 'Technical' },
        { value: 'offer', label: 'Offer' },
        { value: 'hired', label: 'Hired' },
        { value: 'rejected', label: 'Rejected' }
      ]
    },
    {
      key: 'experience',
      label: 'Experience',
      type: 'select' as const,
      options: [
        { value: 'junior', label: 'Junior (0-2 years)' },
        { value: 'mid', label: 'Mid (3-5 years)' },
        { value: 'senior', label: 'Senior (6+ years)' }
      ]
    }
  ];

  // Render loading state
  if (loading) {
    return (
      <div className="h-screen bg-background">
        <div className="border-b bg-card h-16 flex items-center px-6">
          <div className="flex items-center space-x-2">
            <Skeleton className="w-8 h-8 rounded-lg" />
            <Skeleton className="w-24 h-6" />
          </div>
        </div>
        <div className="flex h-full">
          <Skeleton className="w-64 h-full" />
          <div className="flex-1 p-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Skeleton className="h-64" />
              <Skeleton className="h-64" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Filter jobs and candidates based on search and filters
  const filteredJobs = jobs.filter(job => {
    if (searchValue && !job.title.toLowerCase().includes(searchValue.toLowerCase()) && 
        !job.company.toLowerCase().includes(searchValue.toLowerCase())) {
      return false;
    }
    if (activeFilters.status && activeFilters.status !== 'all' && job.status !== activeFilters.status) return false;
    if (activeFilters.type && activeFilters.type !== 'all' && job.type !== activeFilters.type) return false;
    if (activeFilters.tags && activeFilters.tags.length > 0) {
      const hasMatchingTag = job.tags.some(tag => 
        activeFilters.tags.some((filterTag: string) => 
          tag.toLowerCase().includes(filterTag.toLowerCase())
        )
      );
      if (!hasMatchingTag) return false;
    }
    return true;
  });

  const filteredCandidates = candidates.filter(candidate => {
    if (searchValue && !candidate.name.toLowerCase().includes(searchValue.toLowerCase()) && 
        !candidate.email.toLowerCase().includes(searchValue.toLowerCase())) {
      return false;
    }
    if (activeFilters.stage && activeFilters.stage !== 'all' && candidate.stage !== activeFilters.stage) return false;
    return true;
  });

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Welcome back! Here's what's happening with your hiring.</p>
            </div>
            
            <DashboardStats />
            
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RecentActivity />
              </div>
              
              <Card className="lg:col-span-1 self-start">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  <Button className="w-full justify-start group" onClick={() => setActiveSection('jobs')}>
                    <Plus className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Post New Job
                  </Button>
                  <Button variant="outline" className="w-full justify-start group" onClick={() => setActiveSection('candidate-kanban')}>
                    <Users className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    View Candidate Pipeline
                  </Button>
                  <Button variant="outline" className="w-full justify-start group" onClick={() => setActiveSection('assessment-builder')}>
                    <Calendar className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Create Assessment
                  </Button>
                  <Button variant="outline" className="w-full justify-start group" onClick={() => setActiveSection('analytics')}>
                    <SettingsIcon className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    View Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'jobs':
      case 'jobs-board':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Jobs Board</h1>
                <p className="text-sm sm:text-base text-muted-foreground">Manage your job postings and track applications</p>
              </div>
              <Button 
                onClick={() => addJob({
                  title: 'New Job Position',
                  company: 'Your Company',
                  location: 'Remote',
                  type: 'full-time',
                  status: 'draft',
                  tags: [],
                  description: 'Job description here...',
                  requirements: [],
                  hiringManager: { name: 'You' }
                })}
                className="w-full sm:w-auto"
              >
                <Plus className="mr-2 h-4 w-4" />
                Post New Job
              </Button>
            </div>

            <SearchAndFilters
              searchPlaceholder="Search jobs..."
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              filters={jobFilters}
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              showAdvancedFilters={showAdvancedFilters}
              onToggleAdvancedFilters={() => setShowAdvancedFilters(!showAdvancedFilters)}
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {filteredJobs.length} jobs found
                </span>
                {Object.keys(activeFilters).length > 0 && (
                  <Badge variant="secondary">Filtered</Badge>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onEdit={(job) => console.log('Edit job:', job)}
                  onView={(job) => console.log('View job:', job)}
                  onArchive={(job) => updateJobStatus(job.id, 'closed')}
                  onDelete={(job) => deleteJob(job.id)}
                />
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <div className="text-muted-foreground text-center">
                    <Briefcase className="mx-auto h-12 w-12 mb-4" />
                    <h3 className="text-lg font-medium mb-2">No jobs found</h3>
                    <p className="text-sm">Try adjusting your search criteria or create a new job posting.</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 'candidates':
      case 'candidate-list':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Candidates</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Manage candidate profiles and applications</p>
            </div>

            <SearchAndFilters
              searchPlaceholder="Search candidates..."
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              filters={candidateFilters}
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm text-muted-foreground">
                {filteredCandidates.length} candidates found
              </span>
              <Button variant="outline" onClick={() => setActiveSection('candidate-kanban')} className="w-full sm:w-auto">
                View Kanban Board
              </Button>
            </div>

            {/* Mobile Card View */}
            <div className="block md:hidden space-y-4">
              {filteredCandidates.map((candidate) => (
                <Card key={candidate.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{candidate.name}</h3>
                          <Badge variant="secondary" className="capitalize">
                            {candidate.stage}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{candidate.email}</p>
                        <p className="text-sm text-muted-foreground mb-2">{candidate.position}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            Applied {candidate.appliedDate.toLocaleDateString()}
                          </span>
                          {candidate.rating && (
                            <div className="flex items-center space-x-1 text-sm">
                              <span>★</span>
                              <span>{candidate.rating}/5</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t">
                      <Button variant="outline" size="sm" className="w-full">
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Desktop Table View */}
            <Card className="hidden md:block">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b">
                      <tr>
                        <th className="text-left p-4 font-medium">Candidate</th>
                        <th className="text-left p-4 font-medium">Position</th>
                        <th className="text-left p-4 font-medium">Stage</th>
                        <th className="text-left p-4 font-medium">Applied</th>
                        <th className="text-left p-4 font-medium">Rating</th>
                        <th className="text-left p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCandidates.map((candidate) => (
                        <tr key={candidate.id} className="border-b hover:bg-muted/50 transition-colors">
                          <td className="p-4">
                            <div>
                              <p className="font-medium">{candidate.name}</p>
                              <p className="text-sm text-muted-foreground">{candidate.email}</p>
                            </div>
                          </td>
                          <td className="p-4">{candidate.position}</td>
                          <td className="p-4">
                            <Badge variant="secondary" className="capitalize">
                              {candidate.stage}
                            </Badge>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {candidate.appliedDate.toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            {candidate.rating && (
                              <div className="flex items-center space-x-1">
                                <span>★</span>
                                <span>{candidate.rating}/5</span>
                              </div>
                            )}
                          </td>
                          <td className="p-4">
                            <Button variant="outline" size="sm">
                              View Profile
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'candidate-kanban':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Candidate Pipeline</h1>
                <p className="text-muted-foreground">Drag and drop candidates through your hiring process</p>
              </div>
              <Button variant="outline" onClick={() => setActiveSection('candidate-list')}>
                View List
              </Button>
            </div>

            <KanbanBoard
              candidates={candidates}
              onCandidateMove={updateCandidateStage}
              onCandidateClick={(candidate) => console.log('View candidate:', candidate)}
            />
          </div>
        );

      case 'assessments':
      case 'assessment-builder':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Assessment Builder</h1>
              <p className="text-muted-foreground">Create custom assessments for your candidates</p>
            </div>
            <AssessmentBuilder />
          </div>
        );

      case 'analytics':
        return <AnalyticsDashboard />;

      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Settings</h1>
              <p className="text-muted-foreground">Configure your hiring platform</p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Basic platform configuration and preferences.
                  </p>
                  <Button variant="outline">Configure</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Job Templates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Manage job posting templates and requirements.
                  </p>
                  <Button variant="outline">Manage Templates</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Hiring Stages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Customize your hiring pipeline stages.
                  </p>
                  <Button variant="outline">Configure Stages</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Integrations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Connect with job boards and external tools.
                  </p>
                  <Button variant="outline">View Integrations</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Section Not Found</h2>
              <p className="text-muted-foreground">The requested section is not available.</p>
              <Button className="mt-4" onClick={() => setActiveSection('dashboard')}>
                Go to Dashboard
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      <TopNavigation
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isDarkMode={isDarkMode}
        onThemeToggle={handleThemeToggle}
        isMobile={isMobile}
        onMobileMenuToggle={() => setMobileMenuOpen(true)}
      />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <SidebarNavigation
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            isCollapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
        )}

        {/* Mobile Sidebar */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarNavigation
              activeSection={activeSection}
              onSectionChange={(section) => {
                setActiveSection(section);
                setMobileMenuOpen(false);
              }}
              isCollapsed={false}
              onToggleCollapse={() => {}}
            />
          </SheetContent>
        </Sheet>
        
        <main className="flex-1 overflow-auto">
          <div className="p-3 sm:p-4 md:p-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}