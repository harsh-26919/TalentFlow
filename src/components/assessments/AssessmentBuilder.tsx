import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  Eye, 
  Save, 
  FileText, 
  ListChecks, 
  MessageSquare, 
  Upload,
  Hash
} from 'lucide-react';

interface Question {
  id: string;
  type: 'single-choice' | 'multi-choice' | 'short-text' | 'long-text' | 'numeric' | 'file-upload';
  title: string;
  description?: string;
  required: boolean;
  options?: string[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
  };
  points?: number;
}

interface AssessmentSection {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

interface Assessment {
  id: string;
  title: string;
  description: string;
  sections: AssessmentSection[];
  timeLimit?: number;
  passingScore?: number;
}

const questionTypes = [
  { value: 'single-choice', label: 'Single Choice', icon: ListChecks },
  { value: 'multi-choice', label: 'Multiple Choice', icon: ListChecks },
  { value: 'short-text', label: 'Short Text', icon: MessageSquare },
  { value: 'long-text', label: 'Long Text', icon: FileText },
  { value: 'numeric', label: 'Numeric', icon: Hash },
  { value: 'file-upload', label: 'File Upload', icon: Upload },
];

function QuestionEditor({ 
  question, 
  onUpdate, 
  onDelete 
}: { 
  question: Question; 
  onUpdate: (question: Question) => void; 
  onDelete: () => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  
  const questionType = questionTypes.find(type => type.value === question.type);
  const Icon = questionType?.icon || MessageSquare;

  const handleUpdate = (updates: Partial<Question>) => {
    onUpdate({ ...question, ...updates });
  };

  const addOption = () => {
    const options = question.options || [];
    handleUpdate({ options: [...options, ''] });
  };

  const updateOption = (index: number, value: string) => {
    const options = [...(question.options || [])];
    options[index] = value;
    handleUpdate({ options });
  };

  const removeOption = (index: number) => {
    const options = [...(question.options || [])];
    options.splice(index, 1);
    handleUpdate({ options });
  };

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
            <Icon className="h-4 w-4" />
            <div>
              <CardTitle className="text-base">{question.title || 'Untitled Question'}</CardTitle>
              <Badge variant="secondary" className="text-xs mt-1">
                {questionType?.label}
              </Badge>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={isEditing ? "default" : "outline"}
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Done' : 'Edit'}
            </Button>
            <Button variant="outline" size="sm" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {isEditing && (
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="question-title">Question Title</Label>
              <Input
                id="question-title"
                value={question.title}
                onChange={(e) => handleUpdate({ title: e.target.value })}
                placeholder="Enter question title"
              />
            </div>
            <div>
              <Label htmlFor="question-points">Points</Label>
              <Input
                id="question-points"
                type="number"
                value={question.points || ''}
                onChange={(e) => handleUpdate({ points: parseInt(e.target.value) || undefined })}
                placeholder="Points"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="question-description">Description (Optional)</Label>
            <Textarea
              id="question-description"
              value={question.description || ''}
              onChange={(e) => handleUpdate({ description: e.target.value })}
              placeholder="Additional instructions or context"
              rows={2}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="required"
              checked={question.required}
              onCheckedChange={(checked) => handleUpdate({ required: checked })}
            />
            <Label htmlFor="required">Required question</Label>
          </div>

          {/* Options for choice questions */}
          {(question.type === 'single-choice' || question.type === 'multi-choice') && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label>Answer Options</Label>
                <Button variant="outline" size="sm" onClick={addOption}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Option
                </Button>
              </div>
              <div className="space-y-2">
                {(question.options || []).map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground w-8">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    <Input
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => removeOption(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Validation for text questions */}
          {(question.type === 'short-text' || question.type === 'long-text') && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Min Length</Label>
                <Input
                  type="number"
                  value={question.validation?.minLength || ''}
                  onChange={(e) => handleUpdate({
                    validation: {
                      ...question.validation,
                      minLength: parseInt(e.target.value) || undefined
                    }
                  })}
                />
              </div>
              <div>
                <Label>Max Length</Label>
                <Input
                  type="number"
                  value={question.validation?.maxLength || ''}
                  onChange={(e) => handleUpdate({
                    validation: {
                      ...question.validation,
                      maxLength: parseInt(e.target.value) || undefined
                    }
                  })}
                />
              </div>
            </div>
          )}

          {/* Validation for numeric questions */}
          {question.type === 'numeric' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Min Value</Label>
                <Input
                  type="number"
                  value={question.validation?.min || ''}
                  onChange={(e) => handleUpdate({
                    validation: {
                      ...question.validation,
                      min: parseInt(e.target.value) || undefined
                    }
                  })}
                />
              </div>
              <div>
                <Label>Max Value</Label>
                <Input
                  type="number"
                  value={question.validation?.max || ''}
                  onChange={(e) => handleUpdate({
                    validation: {
                      ...question.validation,
                      max: parseInt(e.target.value) || undefined
                    }
                  })}
                />
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

function SectionEditor({ 
  section, 
  onUpdate, 
  onDelete 
}: { 
  section: AssessmentSection; 
  onUpdate: (section: AssessmentSection) => void; 
  onDelete: () => void;
}) {
  const addQuestion = (type: Question['type']) => {
    const newQuestion: Question = {
      id: `question-${Date.now()}`,
      type,
      title: '',
      required: false,
      options: (type === 'single-choice' || type === 'multi-choice') ? [''] : undefined,
    };
    
    onUpdate({
      ...section,
      questions: [...section.questions, newQuestion]
    });
  };

  const updateQuestion = (questionId: string, updates: Question) => {
    const questions = section.questions.map(q => 
      q.id === questionId ? updates : q
    );
    onUpdate({ ...section, questions });
  };

  const deleteQuestion = (questionId: string) => {
    const questions = section.questions.filter(q => q.id !== questionId);
    onUpdate({ ...section, questions });
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <Input
              value={section.title}
              onChange={(e) => onUpdate({ ...section, title: e.target.value })}
              placeholder="Section Title"
              className="text-lg font-semibold border-none px-0 shadow-none focus-visible:ring-0"
            />
            <Textarea
              value={section.description || ''}
              onChange={(e) => onUpdate({ ...section, description: e.target.value })}
              placeholder="Section description (optional)"
              className="mt-2 border-none px-0 shadow-none focus-visible:ring-0 resize-none"
              rows={2}
            />
          </div>
          <Button variant="outline" onClick={onDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {section.questions.map((question) => (
            <QuestionEditor
              key={question.id}
              question={question}
              onUpdate={(updates) => updateQuestion(question.id, updates)}
              onDelete={() => deleteQuestion(question.id)}
            />
          ))}
          
          <div className="border-2 border-dashed border-muted rounded-lg p-6">
            <h4 className="font-medium mb-3">Add Question</h4>
            <div className="grid grid-cols-3 gap-2">
              {questionTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <Button
                    key={type.value}
                    variant="outline"
                    className="h-20 flex flex-col items-center space-y-2"
                    onClick={() => addQuestion(type.value as Question['type'])}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs">{type.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function AssessmentBuilder() {
  const [assessment, setAssessment] = useState<Assessment>({
    id: 'assessment-1',
    title: 'New Assessment',
    description: '',
    sections: [],
  });

  const [showPreview, setShowPreview] = useState(false);

  const addSection = () => {
    const newSection: AssessmentSection = {
      id: `section-${Date.now()}`,
      title: 'New Section',
      questions: [],
    };
    
    setAssessment({
      ...assessment,
      sections: [...assessment.sections, newSection]
    });
  };

  const updateSection = (sectionId: string, updates: AssessmentSection) => {
    const sections = assessment.sections.map(s => 
      s.id === sectionId ? updates : s
    );
    setAssessment({ ...assessment, sections });
  };

  const deleteSection = (sectionId: string) => {
    const sections = assessment.sections.filter(s => s.id !== sectionId);
    setAssessment({ ...assessment, sections });
  };

  const totalQuestions = assessment.sections.reduce((sum, section) => sum + section.questions.length, 0);

  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* Builder Panel */}
      <div className={`${showPreview ? 'col-span-8' : 'col-span-12'} space-y-6`}>
        {/* Assessment Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Assessment Builder</CardTitle>
              <div className="flex items-center space-x-2">
                <Button
                  variant={showPreview ? "default" : "outline"}
                  onClick={() => setShowPreview(!showPreview)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  {showPreview ? 'Hide Preview' : 'Show Preview'}
                </Button>
                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Assessment
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="assessment-title">Assessment Title</Label>
                <Input
                  id="assessment-title"
                  value={assessment.title}
                  onChange={(e) => setAssessment({ ...assessment, title: e.target.value })}
                  placeholder="Enter assessment title"
                />
              </div>
              <div>
                <Label htmlFor="time-limit">Time Limit (minutes)</Label>
                <Input
                  id="time-limit"
                  type="number"
                  value={assessment.timeLimit || ''}
                  onChange={(e) => setAssessment({ 
                    ...assessment, 
                    timeLimit: parseInt(e.target.value) || undefined 
                  })}
                  placeholder="No limit"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="assessment-description">Description</Label>
              <Textarea
                id="assessment-description"
                value={assessment.description}
                onChange={(e) => setAssessment({ ...assessment, description: e.target.value })}
                placeholder="Describe this assessment"
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{assessment.sections.length} sections • {totalQuestions} questions</span>
              <div className="flex items-center space-x-4">
                <div>
                  <Label htmlFor="passing-score" className="text-sm">Passing Score (%)</Label>
                  <Input
                    id="passing-score"
                    type="number"
                    value={assessment.passingScore || ''}
                    onChange={(e) => setAssessment({ 
                      ...assessment, 
                      passingScore: parseInt(e.target.value) || undefined 
                    })}
                    placeholder="70"
                    className="w-20 h-8"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sections */}
        <div className="space-y-4">
          {assessment.sections.map((section) => (
            <SectionEditor
              key={section.id}
              section={section}
              onUpdate={(updates) => updateSection(section.id, updates)}
              onDelete={() => deleteSection(section.id)}
            />
          ))}
          
          <Card className="border-2 border-dashed">
            <CardContent className="flex items-center justify-center py-12">
              <Button onClick={addSection} size="lg">
                <Plus className="h-5 w-5 mr-2" />
                Add Section
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Preview Panel */}
      {showPreview && (
        <div className="col-span-4">
          <Card className="sticky top-4 h-fit">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="h-4 w-4 mr-2" />
                Live Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="border-b pb-4">
                  <h3 className="font-semibold">{assessment.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {assessment.description}
                  </p>
                  {assessment.timeLimit && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Time limit: {assessment.timeLimit} minutes
                    </p>
                  )}
                </div>
                
                {assessment.sections.map((section, sectionIndex) => (
                  <div key={section.id} className="space-y-3">
                    <div>
                      <h4 className="font-medium">
                        Section {sectionIndex + 1}: {section.title}
                      </h4>
                      {section.description && (
                        <p className="text-sm text-muted-foreground">
                          {section.description}
                        </p>
                      )}
                    </div>
                    
                    {section.questions.map((question, questionIndex) => (
                      <div key={question.id} className="ml-4 p-3 border rounded-md">
                        <div className="flex items-start justify-between">
                          <p className="text-sm font-medium">
                            {questionIndex + 1}. {question.title || 'Untitled Question'}
                          </p>
                          {question.required && (
                            <Badge variant="destructive" className="text-xs">
                              Required
                            </Badge>
                          )}
                        </div>
                        
                        {question.description && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {question.description}
                          </p>
                        )}
                        
                        <div className="mt-2 text-xs text-muted-foreground">
                          Type: {questionTypes.find(t => t.value === question.type)?.label}
                          {question.points && ` • ${question.points} points`}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
                
                {assessment.sections.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Add sections and questions to see the preview</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}