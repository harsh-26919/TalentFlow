import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { MoreHorizontal, Plus, Mail, Phone } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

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
}

interface KanbanColumnProps {
  title: string;
  candidates: Candidate[];
  stage: Candidate['stage'];
  onCandidateMove: (candidateId: string, newStage: Candidate['stage']) => void;
  onCandidateClick: (candidate: Candidate) => void;
}

const stageConfig = {
  applied: { title: 'Applied', color: 'bg-blue-100 text-blue-800', count: 0 },
  screen: { title: 'Screen', color: 'bg-yellow-100 text-yellow-800', count: 0 },
  tech: { title: 'Tech Interview', color: 'bg-purple-100 text-purple-800', count: 0 },
  offer: { title: 'Offer', color: 'bg-orange-100 text-orange-800', count: 0 },
  hired: { title: 'Hired', color: 'bg-green-100 text-green-800', count: 0 },
  rejected: { title: 'Rejected', color: 'bg-red-100 text-red-800', count: 0 },
};

function CandidateCard({ 
  candidate, 
  onMove, 
  onClick 
}: { 
  candidate: Candidate; 
  onMove: (newStage: Candidate['stage']) => void;
  onClick: () => void;
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.setData('text/plain', candidate.id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <Card 
      className={`cursor-pointer hover:shadow-md transition-all ${isDragging ? 'opacity-50' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={candidate.avatar} alt={candidate.name} />
              <AvatarFallback className="text-xs">
                {candidate.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-medium text-sm">{candidate.name}</h4>
              <p className="text-xs text-muted-foreground">{candidate.position}</p>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onMove('screen'); }}>
                Move to Screen
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onMove('tech'); }}>
                Move to Tech
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onMove('offer'); }}>
                Move to Offer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onMove('hired'); }}>
                Mark as Hired
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={(e) => { e.stopPropagation(); onMove('rejected'); }}
                className="text-destructive"
              >
                Reject
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">{candidate.experience}</p>
          
          <div className="flex flex-wrap gap-1">
            {candidate.skills.slice(0, 2).map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {candidate.skills.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{candidate.skills.length - 2}
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Mail className="h-3 w-3" />
              <Phone className="h-3 w-3" />
            </div>
            {candidate.rating && (
              <div className="flex items-center space-x-1">
                <span>★</span>
                <span>{candidate.rating}/5</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function KanbanColumn({ title, candidates, stage, onCandidateMove, onCandidateClick }: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const candidateId = e.dataTransfer.getData('text/plain');
    onCandidateMove(candidateId, stage);
  };

  const config = stageConfig[stage];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center space-x-2">
          <h3 className="font-medium">{title}</h3>
          <Badge className={config.color}>
            {candidates.length}
          </Badge>
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <Plus className="h-3 w-3" />
        </Button>
      </div>
      
      <div 
        className={`flex-1 p-3 space-y-3 min-h-96 ${isDragOver ? 'bg-muted/50' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onMove={(newStage) => onCandidateMove(candidate.id, newStage)}
            onClick={() => onCandidateClick(candidate)}
          />
        ))}
        
        {candidates.length === 0 && (
          <div className="flex items-center justify-center h-32 text-muted-foreground text-sm border-2 border-dashed border-muted rounded-lg">
            Drop candidates here
          </div>
        )}
      </div>
    </div>
  );
}

interface KanbanBoardProps {
  candidates: Candidate[];
  onCandidateMove: (candidateId: string, newStage: Candidate['stage']) => void;
  onCandidateClick: (candidate: Candidate) => void;
}

export function KanbanBoard({ candidates, onCandidateMove, onCandidateClick }: KanbanBoardProps) {
  const stages: Array<{ key: Candidate['stage']; title: string }> = [
    { key: 'applied', title: 'Applied' },
    { key: 'screen', title: 'Screening' },
    { key: 'tech', title: 'Technical' },
    { key: 'offer', title: 'Offer' },
    { key: 'hired', title: 'Hired' },
    { key: 'rejected', title: 'Rejected' },
  ];

  const groupedCandidates = stages.reduce((acc, stage) => {
    acc[stage.key] = candidates.filter(candidate => candidate.stage === stage.key);
    return acc;
  }, {} as Record<Candidate['stage'], Candidate[]>);

  return (
    <div className="flex space-x-4 overflow-x-auto pb-4">
      {stages.map((stage) => (
        <Card key={stage.key} className="flex-shrink-0 w-80">
          <KanbanColumn
            title={stage.title}
            candidates={groupedCandidates[stage.key]}
            stage={stage.key}
            onCandidateMove={onCandidateMove}
            onCandidateClick={onCandidateClick}
          />
        </Card>
      ))}
    </div>
  );
}