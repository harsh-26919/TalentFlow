import { useState, useEffect } from 'react';

// Mock data types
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

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  position: string;
  experience: string;
  skills: string[];
  stage: 'applied' | 'screen' | 'tech' | 'offer' | 'hired' | 'rejected';
  appliedDate: Date;
  salary?: number;
  rating?: number;
  jobId?: string;
  notes?: string;
}

// Generate mock jobs
const generateMockJobs = (): Job[] => [
  {
    id: 'job-1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: { min: 120000, max: 160000, currency: '$' },
    status: 'active',
    tags: ['React', 'TypeScript', 'Next.js', 'Remote'],
    applicants: 89,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    description: 'We are looking for a Senior Frontend Developer to join our growing team...',
    requirements: ['5+ years React experience', 'TypeScript proficiency', 'Team leadership'],
    hiringManager: { name: 'Sarah Johnson' }
  },
  {
    id: 'job-2',
    title: 'Product Designer',
    company: 'DesignLab',
    location: 'New York, NY',
    type: 'full-time',
    salary: { min: 90000, max: 130000, currency: '$' },
    status: 'active',
    tags: ['Figma', 'UX/UI', 'Design Systems', 'Hybrid'],
    applicants: 67,
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    description: 'Join our design team to create amazing user experiences...',
    requirements: ['3+ years product design', 'Figma expertise', 'Portfolio required'],
    hiringManager: { name: 'Michael Chen' }
  },
  {
    id: 'job-3',
    title: 'Backend Engineer',
    company: 'DataFlow',
    location: 'Austin, TX',
    type: 'full-time',
    salary: { min: 110000, max: 140000, currency: '$' },
    status: 'paused',
    tags: ['Node.js', 'Python', 'AWS', 'Remote'],
    applicants: 124,
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000),
    description: 'Build scalable backend systems and APIs...',
    requirements: ['Node.js or Python', 'Cloud experience', 'Database design'],
    hiringManager: { name: 'Emily Rodriguez' }
  },
  {
    id: 'job-4',
    title: 'DevOps Engineer',
    company: 'CloudTech',
    location: 'Seattle, WA',
    type: 'full-time',
    salary: { min: 130000, max: 170000, currency: '$' },
    status: 'active',
    tags: ['Kubernetes', 'Docker', 'CI/CD', 'On-site'],
    applicants: 45,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    description: 'Manage our cloud infrastructure and deployment pipelines...',
    requirements: ['Kubernetes experience', 'CI/CD pipelines', 'AWS/GCP'],
    hiringManager: { name: 'David Kim' }
  },
  {
    id: 'job-5',
    title: 'UX Researcher',
    company: 'UserLab',
    location: 'Boston, MA',
    type: 'contract',
    salary: { min: 80, max: 120, currency: '$' },
    status: 'draft',
    tags: ['User Research', 'Analytics', 'Testing', 'Remote'],
    applicants: 23,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    description: 'Conduct user research to inform product decisions...',
    requirements: ['Research methodology', 'Analytics tools', 'Communication skills'],
    hiringManager: { name: 'Lisa Thompson' }
  }
];

// Generate mock candidates
const generateMockCandidates = (): Candidate[] => [
  {
    id: 'candidate-1',
    name: 'Alex Chen',
    email: 'alex.chen@email.com',
    phone: '+1 (555) 123-4567',
    position: 'Senior Frontend Developer',
    experience: '6 years experience in React and TypeScript',
    skills: ['React', 'TypeScript', 'Next.js', 'Node.js'],
    stage: 'applied',
    appliedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    rating: 4.5,
    jobId: 'job-1'
  },
  {
    id: 'candidate-2',
    name: 'Maria Rodriguez',
    email: 'maria.rodriguez@email.com',
    phone: '+1 (555) 234-5678',
    position: 'Product Designer',
    experience: '4 years in UX/UI design for SaaS products',
    skills: ['Figma', 'Sketch', 'User Research', 'Prototyping'],
    stage: 'screen',
    appliedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    rating: 4.2,
    jobId: 'job-2'
  },
  {
    id: 'candidate-3',
    name: 'James Wilson',
    email: 'james.wilson@email.com',
    position: 'Backend Engineer',
    experience: '5 years in Python and Node.js development',
    skills: ['Python', 'Node.js', 'PostgreSQL', 'AWS'],
    stage: 'tech',
    appliedDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    rating: 4.0,
    jobId: 'job-3'
  },
  {
    id: 'candidate-4',
    name: 'Sarah Kim',
    email: 'sarah.kim@email.com',
    phone: '+1 (555) 345-6789',
    position: 'DevOps Engineer',
    experience: '7 years in cloud infrastructure and DevOps',
    skills: ['Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
    stage: 'offer',
    appliedDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    rating: 4.8,
    jobId: 'job-4'
  },
  {
    id: 'candidate-5',
    name: 'David Johnson',
    email: 'david.johnson@email.com',
    position: 'Frontend Developer',
    experience: '3 years in React and modern JavaScript',
    skills: ['React', 'JavaScript', 'CSS', 'Git'],
    stage: 'hired',
    appliedDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    rating: 4.3,
    jobId: 'job-1'
  },
  {
    id: 'candidate-6',
    name: 'Lisa Zhang',
    email: 'lisa.zhang@email.com',
    position: 'UX Researcher',
    experience: '4 years in user research and analytics',
    skills: ['User Research', 'Analytics', 'A/B Testing', 'Surveys'],
    stage: 'rejected',
    appliedDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    rating: 3.5,
    jobId: 'job-5'
  },
  {
    id: 'candidate-7',
    name: 'Michael Brown',
    email: 'michael.brown@email.com',
    phone: '+1 (555) 456-7890',
    position: 'Full Stack Developer',
    experience: '5 years full-stack development',
    skills: ['React', 'Node.js', 'MongoDB', 'GraphQL'],
    stage: 'applied',
    appliedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    rating: 4.1,
    jobId: 'job-1'
  },
  {
    id: 'candidate-8',
    name: 'Jennifer Lee',
    email: 'jennifer.lee@email.com',
    position: 'Senior Designer',
    experience: '6 years in product and visual design',
    skills: ['Figma', 'Adobe Creative Suite', 'Design Systems', 'Branding'],
    stage: 'screen',
    appliedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    rating: 4.6,
    jobId: 'job-2'
  }
];

export function useMockData() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      setJobs(generateMockJobs());
      setCandidates(generateMockCandidates());
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const updateJobStatus = (jobId: string, status: Job['status']) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, status } : job
    ));
  };

  const updateCandidateStage = (candidateId: string, stage: Candidate['stage']) => {
    setCandidates(candidates.map(candidate => 
      candidate.id === candidateId ? { ...candidate, stage } : candidate
    ));
  };

  const deleteJob = (jobId: string) => {
    setJobs(jobs.filter(job => job.id !== jobId));
  };

  const addJob = (job: Omit<Job, 'id' | 'createdAt' | 'applicants'>) => {
    const newJob: Job = {
      ...job,
      id: `job-${Date.now()}`,
      createdAt: new Date(),
      applicants: 0
    };
    setJobs([newJob, ...jobs]);
  };

  return {
    jobs,
    candidates,
    loading,
    updateJobStatus,
    updateCandidateStage,
    deleteJob,
    addJob
  };
}