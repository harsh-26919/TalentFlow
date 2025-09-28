import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, Users, Briefcase, Clock, Target, Download, Filter } from 'lucide-react';

// Mock data for charts
const candidatesByStageData = [
  { stage: 'Applied', count: 156, percentage: 35 },
  { stage: 'Screening', count: 89, percentage: 20 },
  { stage: 'Technical', count: 67, percentage: 15 },
  { stage: 'Final', count: 45, percentage: 10 },
  { stage: 'Offer', count: 23, percentage: 5 },
  { stage: 'Hired', count: 67, percentage: 15 }
];

const hiringTrendsData = [
  { month: 'Jan', hired: 12, applied: 145 },
  { month: 'Feb', hired: 8, applied: 128 },
  { month: 'Mar', hired: 15, applied: 189 },
  { month: 'Apr', hired: 18, applied: 234 },
  { month: 'May', hired: 22, applied: 198 },
  { month: 'Jun', hired: 25, applied: 267 }
];

const timeToHireData = [
  { job: 'Frontend Dev', avgDays: 18, target: 21 },
  { job: 'Backend Dev', avgDays: 22, target: 28 },
  { job: 'Designer', avgDays: 15, target: 18 },
  { job: 'Product Mgr', avgDays: 35, target: 42 },
  { job: 'DevOps', avgDays: 28, target: 35 }
];

const sourceEffectivenessData = [
  { source: 'LinkedIn', candidates: 45, hired: 12, cost: 2500 },
  { source: 'Job Boards', candidates: 78, hired: 8, cost: 1200 },
  { source: 'Referrals', candidates: 23, hired: 15, cost: 500 },
  { source: 'Career Page', candidates: 34, hired: 6, cost: 0 },
  { source: 'Recruiters', candidates: 28, hired: 9, cost: 5000 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    label: string;
    trend: 'up' | 'down';
  };
  icon: React.ReactNode;
  className?: string;
}

function MetricCard({ title, value, change, icon, className }: MetricCardProps) {
  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
            {change && (
              <div className="flex items-center space-x-1 mt-2">
                <Badge variant={change.trend === 'up' ? 'default' : 'destructive'} className="text-xs">
                  {change.trend === 'up' ? (
                    <TrendingUp className="w-3 h-3 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1" />
                  )}
                  {change.value > 0 ? '+' : ''}{change.value}%
                </Badge>
                <span className="text-xs text-muted-foreground">{change.label}</span>
              </div>
            )}
          </div>
          <div className="text-muted-foreground">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Track your hiring performance and metrics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select defaultValue="last-30-days">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-90-days">Last 90 days</SelectItem>
              <SelectItem value="last-year">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Hires"
          value={67}
          change={{ value: 12.5, label: 'from last month', trend: 'up' }}
          icon={<Users className="h-6 w-6" />}
        />
        <MetricCard
          title="Active Jobs"
          value={12}
          change={{ value: 8.2, label: 'from last month', trend: 'up' }}
          icon={<Briefcase className="h-6 w-6" />}
        />
        <MetricCard
          title="Avg. Time to Hire"
          value="18 days"
          change={{ value: -12.3, label: 'improvement', trend: 'up' }}
          icon={<Clock className="h-6 w-6" />}
        />
        <MetricCard
          title="Conversion Rate"
          value="15.2%"
          change={{ value: 3.1, label: 'from last month', trend: 'up' }}
          icon={<Target className="h-6 w-6" />}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Candidates by Stage */}
        <Card>
          <CardHeader>
            <CardTitle>Candidates by Stage</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={candidatesByStageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="stage" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hiring Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Hiring Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hiringTrendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="hired" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="applied" stroke="#6366f1" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Time to Hire by Position */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Time to Hire by Position</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timeToHireData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="job" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="avgDays" fill="#f59e0b" />
                <Bar dataKey="target" fill="#e5e7eb" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Application Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Application Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sourceEffectivenessData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="candidates"
                >
                  {sourceEffectivenessData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Source Effectiveness Table */}
      <Card>
        <CardHeader>
          <CardTitle>Source Effectiveness</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-medium">Source</th>
                  <th className="text-left p-4 font-medium">Candidates</th>
                  <th className="text-left p-4 font-medium">Hired</th>
                  <th className="text-left p-4 font-medium">Conversion Rate</th>
                  <th className="text-left p-4 font-medium">Cost per Hire</th>
                  <th className="text-left p-4 font-medium">ROI</th>
                </tr>
              </thead>
              <tbody>
                {sourceEffectivenessData.map((source, index) => {
                  const conversionRate = ((source.hired / source.candidates) * 100).toFixed(1);
                  const costPerHire = source.hired > 0 ? (source.cost / source.hired).toFixed(0) : 'N/A';
                  const roi = source.cost > 0 ? (((source.hired * 5000 - source.cost) / source.cost) * 100).toFixed(0) : 'N/A';
                  
                  return (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">{source.source}</td>
                      <td className="p-4">{source.candidates}</td>
                      <td className="p-4">{source.hired}</td>
                      <td className="p-4">
                        <Badge variant={parseFloat(conversionRate) > 20 ? 'default' : 'secondary'}>
                          {conversionRate}%
                        </Badge>
                      </td>
                      <td className="p-4">${costPerHire}</td>
                      <td className="p-4">
                        {roi !== 'N/A' && (
                          <Badge variant={parseFloat(roi) > 100 ? 'default' : 'destructive'}>
                            {roi}%
                          </Badge>
                        )}
                        {roi === 'N/A' && <span className="text-muted-foreground">-</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: 'Senior Frontend Developer', applicants: 89, hired: 3, rate: '3.4%' },
                { title: 'Product Designer', applicants: 67, hired: 2, rate: '3.0%' },
                { title: 'Backend Engineer', applicants: 124, hired: 2, rate: '1.6%' },
                { title: 'DevOps Engineer', applicants: 45, hired: 1, rate: '2.2%' }
              ].map((job, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{job.title}</p>
                    <p className="text-sm text-muted-foreground">{job.applicants} applicants</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{job.hired} hired</p>
                    <Badge variant="secondary">{job.rate}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bottlenecks & Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <p className="font-medium text-yellow-800">Technical Interview Stage</p>
                </div>
                <p className="text-sm text-yellow-700">
                  High drop-off rate (40%) in technical interviews. Consider adjusting difficulty or process.
                </p>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <p className="font-medium text-green-800">Referral Program Success</p>
                </div>
                <p className="text-sm text-green-700">
                  Referrals have the highest conversion rate (65%) and lowest cost per hire.
                </p>
              </div>
              
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <p className="font-medium text-blue-800">Time to Hire Improvement</p>
                </div>
                <p className="text-sm text-blue-700">
                  Average time to hire decreased by 12% this month. Great progress!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}