import { useState } from 'react';
import { Stakeholder, OutreachActivity, CaseStudy } from '../types/stakeholder';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { AddOutreachDialog } from './AddOutreachDialog';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Switch } from './ui/switch';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Briefcase, 
  Calendar,
  Edit2,
  Save,
  X,
  Send,
  Clock,
  TrendingUp,
  CheckCircle2,
  XCircle,
  MinusCircle,
  MessageSquare,
  Sparkles,
  Plus,
  Lightbulb,
  Building2,
  Users,
  Target,
  BarChart3,
  UserCircle,
  ArrowUp,
  ArrowDown,
  ChevronsUpDown,
  Check,
  Maximize2
} from 'lucide-react';

interface StakeholderDetailProps {
  stakeholder: Stakeholder;
  activities: OutreachActivity[];
  caseStudies: CaseStudy[];
  onUpdate: (id: string, updates: Partial<Stakeholder>) => void;
  onAddActivity: (activity: Omit<OutreachActivity, 'id'>) => void;
}

export function StakeholderDetail({ 
  stakeholder, 
  activities, 
  caseStudies, 
  onUpdate,
  onAddActivity 
}: StakeholderDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(stakeholder);
  const [showEmailComposer, setShowEmailComposer] = useState(false);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCaseStudies, setSelectedCaseStudies] = useState<string[]>([]);
  const [customInstruction, setCustomInstruction] = useState('');
  const [openDropdown, setOpenDropdown] = useState(false);
  const [expandUseCases, setExpandUseCases] = useState(false);

  const handleSave = () => {
    onUpdate(stakeholder.id, editedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData(stakeholder);
    setIsEditing(false);
  };

  const generateEmail = () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      // Use selected case study or default to first one
      const selectedStudies = selectedCaseStudies.map(id => caseStudies.find(cs => cs.id === id)).filter(Boolean) as CaseStudy[];
      const defaultStudy = caseStudies[0];

      const subject = `Transforming ${stakeholder.company}'s ${stakeholder.department || 'Operations'}`;
      
      let body = `Dear ${stakeholder.name.split(' ')[0]},\n\nI hope this message finds you well. I've been following ${stakeholder.company}'s impressive work`;
      
      if (stakeholder.projects && stakeholder.projects.length > 0) {
        body += ` in ${stakeholder.projects[0]}`;
      }
      
      body += `, and I believe we have some insights that could be valuable for your team.\n\n`;
      
      // Add custom instruction if provided
      if (customInstruction.trim()) {
        body += `${customInstruction}\n\n`;
      }
      
      if (stakeholder.interests && stakeholder.interests.length > 0) {
        body += `Given your focus on ${stakeholder.interests.slice(0, 2).join(' and ')}, I wanted to share how we recently helped a similar organization achieve remarkable results:\n\n`;
      }
      
      if (selectedStudies.length > 0) {
        selectedStudies.forEach((study, index) => {
          body += `${study.title}\n`;
          body += `${study.outcomes.slice(0, 2).map(outcome => `• ${outcome}`).join('\n')}\n\n`;
          if (index < selectedStudies.length - 1) {
            body += `Additionally, we have another success story:\n\n`;
          }
        });
      } else {
        body += `${defaultStudy.title}\n`;
        body += `${defaultStudy.outcomes.slice(0, 2).map(outcome => `• ${outcome}`).join('\n')}\n\n`;
      }
      
      body += `I'd love to explore how we might support your ${stakeholder.projects?.[0] || 'initiatives'} with similar outcomes. Would you be open to a brief 20-minute conversation next week?\n\n`;
      body += `Looking forward to connecting,\nBest regards`;

      setEmailSubject(subject);
      setEmailBody(body);
      setIsGenerating(false);
    }, 1500);
  };

  const getRelationshipColor = (relationship: string) => {
    switch (relationship) {
      case 'hot': return 'bg-emerald-500/20 text-emerald-700 border-emerald-300';
      case 'warm': return 'bg-amber-500/20 text-amber-700 border-amber-300';
      case 'cold': return 'bg-slate-500/20 text-slate-700 border-slate-300';
      default: return 'bg-slate-500/20 text-slate-700 border-slate-300';
    }
  };

  const getOutcomeIcon = (outcome: string) => {
    switch (outcome) {
      case 'positive': return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'negative': return <XCircle className="w-4 h-4 text-rose-600" />;
      case 'neutral': return <MinusCircle className="w-4 h-4 text-slate-600" />;
      case 'no-response': return <Clock className="w-4 h-4 text-amber-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <Card className="p-6 bg-white shadow-sm border border-[#E4E4EA]">
        <div className="flex items-start gap-6">
          <div className="relative">
            <img 
              src={stakeholder.photoUrl} 
              alt={stakeholder.name}
              className="w-32 h-32 rounded-2xl object-cover shadow-lg ring-4 ring-white"
            />
            <Badge 
              className={`absolute -bottom-2 -right-2 ${getRelationshipColor(stakeholder.relationship)}`}
            >
              {stakeholder.relationship.toUpperCase()}
            </Badge>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-4">
              <div>
                {isEditing ? (
                  <Input
                    value={editedData.name}
                    onChange={(e) => setEditedData({ ...editedData, name: e.target.value })}
                    className="mb-2"
                  />
                ) : (
                  <h1 className="text-3xl mb-2 text-[#1C0047]">{stakeholder.name}</h1>
                )}
                
                {isEditing ? (
                  <Input
                    value={editedData.title}
                    onChange={(e) => setEditedData({ ...editedData, title: e.target.value })}
                  />
                ) : (
                  <p className="text-lg text-[#857961]">{stakeholder.title}</p>
                )}
              </div>

              <div className="flex gap-2">
                {!isEditing ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(true)}
                      className="gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => setShowEmailComposer(!showEmailComposer)}
                      className="gap-2 bg-[#1C0047] hover:bg-[#2d0066] text-white"
                    >
                      <Mail className="w-4 h-4" />
                      Draft Email
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCancel}
                      className="gap-2"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSave}
                      className="gap-2 bg-[#1C0047] hover:bg-[#2d0066]"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-slate-700">
                <Briefcase className="w-4 h-4 text-[#1C0047]" />
                {isEditing ? (
                  <Input
                    value={editedData.company}
                    onChange={(e) => setEditedData({ ...editedData, company: e.target.value })}
                    className="h-8"
                  />
                ) : (
                  <span>{stakeholder.company}</span>
                )}
              </div>

              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="w-4 h-4 text-[#1C0047]" />
                {isEditing ? (
                  <Input
                    value={editedData.location}
                    onChange={(e) => setEditedData({ ...editedData, location: e.target.value })}
                    className="h-8"
                  />
                ) : (
                  <span className="truncate">{stakeholder.location}</span>
                )}
              </div>

              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="w-4 h-4 text-[#1C0047]" />
                {isEditing ? (
                  <Input
                    value={editedData.email}
                    onChange={(e) => setEditedData({ ...editedData, email: e.target.value })}
                    className="h-8"
                  />
                ) : (
                  <a href={`mailto:${stakeholder.email}`} className="hover:text-[#FFA497] truncate">
                    {stakeholder.email}
                  </a>
                )}
              </div>

              {stakeholder.phone && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone className="w-4 h-4 text-[#1C0047]" />
                  <span>{stakeholder.phone}</span>
                </div>
              )}

              <div className="flex items-center gap-2 text-slate-700 col-span-2">
                <Linkedin className="w-4 h-4 text-[#1C0047]" />
                <a 
                  href={stakeholder.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#1C0047] hover:text-[#FFA497] truncate"
                >
                  View LinkedIn Profile →
                </a>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Content - Full Width */}
      <Tabs defaultValue="details" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="outreach">Outreach History</TabsTrigger>
          <TabsTrigger value="email">Email Composer</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-6">
          {/* Bio with Areas of Interest */}
          <Card className="p-5">
            <h3 className="mb-2 flex items-center gap-2 text-base">
              <MessageSquare className="w-4 h-4 text-[#1C0047]" />
              About
            </h3>
            {isEditing ? (
              <Textarea
                value={editedData.bio || ''}
                onChange={(e) => setEditedData({ ...editedData, bio: e.target.value })}
                rows={3}
              />
            ) : (
              <p className="text-sm text-slate-700">{stakeholder.bio}</p>
            )}
            
            {/* Areas of Interest within About */}
            {stakeholder.interests && stakeholder.interests.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-500 mb-1.5">Areas of Interest</p>
                <div className="flex flex-wrap gap-1.5">
                  {stakeholder.interests.map((interest, index) => (
                    <Badge key={index} variant="outline" className="border-purple-300 text-purple-700 text-xs">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Two Column Layout for Details */}
          <div className="grid grid-cols-2 gap-4">
            {/* Left Column */}
            <div className="space-y-4">
              {/* Personal & Contact Information */}
              <Card className="p-4">
                <h3 className="mb-2.5 flex items-center gap-1.5 text-sm">
                  <UserCircle className="w-3.5 h-3.5 text-indigo-600" />
                  Personal Information
                </h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-slate-500">Client Name</label>
                    {isEditing ? (
                      <Input
                        value={editedData.clientName || ''}
                        onChange={(e) => setEditedData({ ...editedData, clientName: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.clientName || '—'}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Designation</label>
                    {isEditing ? (
                      <Input
                        value={editedData.designation || editedData.title}
                        onChange={(e) => setEditedData({ ...editedData, designation: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.designation || stakeholder.title}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Designation Seniority</label>
                    {isEditing ? (
                      <Input
                        value={editedData.designationSeniority || ''}
                        onChange={(e) => setEditedData({ ...editedData, designationSeniority: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.designationSeniority || '—'}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Location</label>
                    {isEditing ? (
                      <Input
                        value={editedData.location}
                        onChange={(e) => setEditedData({ ...editedData, location: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.location}</p>
                    )}
                  </div>
                </div>
              </Card>

              {/* Company & Department Info */}
              <Card className="p-4">
                <h3 className="mb-2.5 flex items-center gap-1.5 text-sm">
                  <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                  Company Information
                </h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-slate-500">Business Segment</label>
                    {isEditing ? (
                      <Input
                        value={editedData.businessSegment || ''}
                        onChange={(e) => setEditedData({ ...editedData, businessSegment: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.businessSegment || '—'}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Business Group</label>
                    {isEditing ? (
                      <Input
                        value={editedData.businessGroup || ''}
                        onChange={(e) => setEditedData({ ...editedData, businessGroup: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.businessGroup || '—'}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Working Group</label>
                    {isEditing ? (
                      <Input
                        value={editedData.workingGroup}
                        onChange={(e) => setEditedData({ ...editedData, workingGroup: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.workingGroup}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Business Functions</label>
                    {isEditing ? (
                      <Input
                        value={editedData.businessFunctions || ''}
                        onChange={(e) => setEditedData({ ...editedData, businessFunctions: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.businessFunctions || '—'}</p>
                    )}
                  </div>
                </div>
              </Card>

              {/* Organizational Hierarchy */}
              <Card className="p-4">
                <h3 className="mb-2.5 flex items-center gap-1.5 text-sm">
                  <Users className="w-3.5 h-3.5 text-indigo-600" />
                  Reporting Structure
                </h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-slate-500">Reporting Manager</label>
                    <p className="mt-0.5 text-xs">{stakeholder.reportsTo || '—'}</p>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Manager Title</label>
                    <p className="mt-0.5 text-xs">{stakeholder.reportingManagerTitle || '—'}</p>
                  </div>
                </div>
              </Card>

              {/* Organization Chart */}
              {(stakeholder.reportsTo || stakeholder.directReports.length > 0) && (
                <Card className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                  <h3 className="mb-2.5 flex items-center gap-1.5 text-sm">
                    <Users className="w-3.5 h-3.5 text-indigo-600" />
                    Organization Chart
                  </h3>
                  <div className="flex flex-col items-center space-y-1.5">
                    {/* Manager */}
                    {stakeholder.reportsTo && (
                      <>
                        <div className="bg-slate-50 border border-slate-300 rounded-lg p-2 w-full text-center shadow-sm">
                          <ArrowUp className="w-3 h-3 text-slate-600 mx-auto mb-0.5" />
                          <p className="text-xs text-slate-500">Reports To</p>
                          <p className="text-sm text-slate-900 mt-0.5">{stakeholder.reportsTo}</p>
                          {stakeholder.reportingManagerTitle && (
                            <p className="text-xs text-slate-600 mt-0.5">{stakeholder.reportingManagerTitle}</p>
                          )}
                        </div>
                        <div className="h-2 w-px bg-gradient-to-b from-slate-300 to-purple-400"></div>
                      </>
                    )}
                    
                    {/* Current Stakeholder */}
                    <div className="bg-gradient-to-br from-[#1C0047] to-[#2d0066] text-white rounded-lg p-2.5 w-full text-center shadow-md">
                      <p className="text-sm font-medium">{stakeholder.name}</p>
                      <p className="text-xs opacity-90 mt-0.5">{stakeholder.title}</p>
                    </div>
                    
                    {/* Direct Reports */}
                    {stakeholder.directReports.length > 0 && (
                      <>
                        <div className="h-2 w-px bg-gradient-to-b from-purple-400 to-emerald-400"></div>
                        <div className="bg-emerald-50/50 border border-emerald-300 rounded-lg p-2 w-full text-center shadow-sm">
                          <ArrowDown className="w-3 h-3 text-emerald-600 mx-auto mb-0.5" />
                          <p className="text-xs text-slate-500">Direct Reports</p>
                          <p className="text-sm text-emerald-900 mt-0.5">{stakeholder.directReports.length} team {stakeholder.directReports.length === 1 ? 'member' : 'members'}</p>
                        </div>
                      </>
                    )}
                  </div>
                </Card>
              )}

              {/* Background Context */}
              {(stakeholder.backgroundContext || isEditing) && (
                <Card className="p-4">
                  <h3 className="mb-2 flex items-center gap-1.5 text-sm">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                    Background / Context
                  </h3>
                  {isEditing ? (
                    <Textarea
                      value={editedData.backgroundContext || ''}
                      onChange={(e) => setEditedData({ ...editedData, backgroundContext: e.target.value })}
                      rows={3}
                      className="text-xs"
                    />
                  ) : (
                    <p className="text-xs text-slate-700">{stakeholder.backgroundContext}</p>
                  )}
                </Card>
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* Engagement & Outreach Strategy */}
              <Card className="p-4">
                <h3 className="mb-2.5 flex items-center gap-1.5 text-sm">
                  <Target className="w-3.5 h-3.5 text-indigo-600" />
                  Engagement Strategy
                </h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-slate-500">Lead Priority</label>
                    {isEditing ? (
                      <Input
                        value={editedData.leadPriority || ''}
                        onChange={(e) => setEditedData({ ...editedData, leadPriority: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.leadPriority || '—'}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">MathCo LinkedIn Connects</label>
                    {stakeholder.mathcoLinkedInConnects && stakeholder.mathcoLinkedInConnects.length > 0 ? (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {stakeholder.mathcoLinkedInConnects.map((connect, index) => (
                          <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.5">
                            {connect}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-0.5 text-xs">—</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Mutual Connections</label>
                    {stakeholder.mutualConnections && stakeholder.mutualConnections.length > 0 ? (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {stakeholder.mutualConnections.map((connection, index) => (
                          <Badge key={index} variant="outline" className="border-indigo-300 text-indigo-700 text-[10px] px-1.5 py-0.5">
                            {connection}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-0.5 text-xs">—</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Introduction Path</label>
                    {isEditing ? (
                      <Input
                        value={editedData.introductionPath || ''}
                        onChange={(e) => setEditedData({ ...editedData, introductionPath: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.introductionPath || '—'}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Pursued in Past</label>
                    {isEditing ? (
                      <Select 
                        value={editedData.pursuedInPast ? 'yes' : 'no'}
                        onValueChange={(value: string) => setEditedData({ ...editedData, pursuedInPast: value === 'yes' })}
                      >
                        <SelectTrigger className="mt-0.5 h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="yes">Yes</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.pursuedInPast ? 'Yes' : 'No'}</p>
                    )}
                  </div>
                </div>
              </Card>

              {/* Lead Status & Tracking */}
              <Card className="p-4">
                <h3 className="mb-2.5 flex items-center gap-1.5 text-sm">
                  <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
                  Lead Tracking
                </h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-slate-500">Who Will Reach Out?</label>
                    {isEditing ? (
                      <Input
                        value={editedData.whoWillReachOut || ''}
                        onChange={(e) => setEditedData({ ...editedData, whoWillReachOut: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.whoWillReachOut || '—'}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Lever for Reachout(s)</label>
                    {stakeholder.leverForReachout && stakeholder.leverForReachout.length > 0 ? (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {stakeholder.leverForReachout.map((lever, index) => (
                          <Badge key={index} variant="secondary" className="bg-purple-100 text-purple-700 text-[10px] px-1.5 py-0.5">
                            {lever}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-0.5 text-xs">—</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Lead Status</label>
                    {isEditing ? (
                      <Input
                        value={editedData.leadStatus || ''}
                        onChange={(e) => setEditedData({ ...editedData, leadStatus: e.target.value })}
                        className="mt-0.5 h-7 text-xs"
                      />
                    ) : (
                      <p className="mt-0.5 text-xs">{stakeholder.leadStatus || '—'}</p>
                    )}
                  </div>
                </div>
              </Card>

              {/* Contractor Companies Table */}
              {stakeholder.contractorCompanies && stakeholder.contractorCompanies.length > 0 && (
                <Card className="p-4">
                  <h3 className="mb-2.5 flex items-center gap-1.5 text-sm">
                    <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                    Contractor Companies
                  </h3>
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-2 py-1.5 text-left text-[10px] text-slate-600">Company Name</th>
                          <th className="px-2 py-1.5 text-right text-[10px] text-slate-600">Count</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {stakeholder.contractorCompanies.map((company, index) => (
                          <tr key={index} className="hover:bg-slate-50 transition-colors">
                            <td className="px-2 py-1.5 text-xs">{company.name}</td>
                            <td className="px-2 py-1.5 text-xs text-right font-medium">{company.count}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="outreach">
          <div className="grid grid-cols-[1fr] gap-4">
            {/* Top - Horizontal Lead Tracker */}
            <Card className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
              <h3 className="mb-4 text-xs">Lead Tracker</h3>
              
              {/* Horizontal Timeline */}
              <div className="flex items-start justify-between gap-2">
                {/* Stage 1: Outreach Done */}
                <div className="flex flex-col items-center flex-1">
                  <div className="flex items-center w-full">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div className={`flex-1 h-0.5 ${
                      activities.some(a => a.outcome === 'positive' || a.outcome === 'neutral')
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                        : 'bg-slate-300'
                    }`}></div>
                  </div>
                  <div className="text-center mt-2">
                    <p className="text-[10px] font-medium text-slate-900">Outreach Done</p>
                    <p className="text-[9px] text-slate-500 mt-0.5">Initial contact</p>
                  </div>
                </div>

                {/* Stage 2: Reply Received */}
                <div className="flex flex-col items-center flex-1">
                  <div className="flex items-center w-full">
                    <div className={`flex-1 h-0.5 ${
                      activities.some(a => a.outcome === 'positive' || a.outcome === 'neutral')
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                        : 'bg-slate-300'
                    }`}></div>
                    <div className="flex flex-col items-center">
                      {activities.some(a => a.outcome === 'positive' || a.outcome === 'neutral') ? (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center"></div>
                      )}
                    </div>
                    <div className={`flex-1 h-0.5 ${
                      activities.some(a => a.outcome === 'positive')
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                        : 'bg-slate-300'
                    }`}></div>
                  </div>
                  <div className="text-center mt-2">
                    <p className={`text-[10px] font-medium ${
                      activities.some(a => a.outcome === 'positive' || a.outcome === 'neutral')
                        ? 'text-slate-900'
                        : 'text-slate-400'
                    }`}>Reply Received</p>
                    <p className="text-[9px] text-slate-500 mt-0.5">Response</p>
                  </div>
                </div>

                {/* Stage 3: Positive Response */}
                <div className="flex flex-col items-center flex-1">
                  <div className="flex items-center w-full">
                    <div className={`flex-1 h-0.5 ${
                      activities.some(a => a.outcome === 'positive')
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                        : 'bg-slate-300'
                    }`}></div>
                    <div className="flex flex-col items-center">
                      {activities.some(a => a.outcome === 'positive') ? (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center"></div>
                      )}
                    </div>
                    <div className={`flex-1 h-0.5 ${
                      activities.some(a => a.type === 'meeting')
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                        : 'bg-slate-300'
                    }`}></div>
                  </div>
                  <div className="text-center mt-2">
                    <p className={`text-[10px] font-medium ${
                      activities.some(a => a.outcome === 'positive')
                        ? 'text-slate-900'
                        : 'text-slate-400'
                    }`}>Positive Response</p>
                    <p className="text-[9px] text-slate-500 mt-0.5">Interest</p>
                  </div>
                </div>

                {/* Stage 4: M1 */}
                <div className="flex flex-col items-center flex-1">
                  <div className="flex items-center w-full">
                    <div className={`flex-1 h-0.5 ${
                      activities.some(a => a.type === 'meeting')
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                        : 'bg-slate-300'
                    }`}></div>
                    <div className="flex flex-col items-center">
                      {activities.some(a => a.type === 'meeting') ? (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center"></div>
                      )}
                    </div>
                    <div className="flex-1 h-0.5 bg-slate-300"></div>
                  </div>
                  <div className="text-center mt-2">
                    <p className={`text-[10px] font-medium ${
                      activities.some(a => a.type === 'meeting')
                        ? 'text-slate-900'
                        : 'text-slate-400'
                    }`}>M1</p>
                    <p className="text-[9px] text-slate-500 mt-0.5">First meeting</p>
                  </div>
                </div>

                {/* Stage 5: Updated in Monday.com */}
                <div className="flex flex-col items-center flex-1">
                  <div className="flex items-center w-full">
                    <div className="flex-1 h-0.5 bg-slate-300"></div>
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center"></div>
                    </div>
                  </div>
                  <div className="text-center mt-2">
                    <p className="text-[10px] font-medium text-slate-400">Monday.com</p>
                    <p className="text-[9px] text-slate-500 mt-0.5">CRM synced</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Bottom - Outreach Timeline */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Outreach Timeline</h3>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="gap-1">
                    <Clock className="w-3 h-3" />
                    {activities.length} activities
                  </Badge>
                  <AddOutreachDialog 
                    stakeholderId={stakeholder.id}
                    onAdd={onAddActivity}
                  />
                </div>
              </div>

              <div className="space-y-4">
                {activities.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-slate-500 mb-4">No outreach activities yet</p>
                    <AddOutreachDialog 
                      stakeholderId={stakeholder.id}
                      onAdd={onAddActivity}
                    />
                  </div>
                ) : (
                  activities.map((activity) => (
                    <div key={activity.id} className="flex gap-4 pb-4 border-b last:border-b-0">
                      <div className="flex-shrink-0 mt-1">
                        {getOutcomeIcon(activity.outcome)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div>
                            <p className="text-slate-900">
                              {activity.type === 'email' && 'Email: '}
                              {activity.type === 'call' && 'Phone Call: '}
                              {activity.type === 'meeting' && 'Meeting: '}
                              {activity.type === 'linkedin' && 'LinkedIn: '}
                              {activity.subject || 'Contact'}
                            </p>
                            <p className="text-sm text-slate-500">
                              {activity.date.toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric' 
                              })} · {activity.performedBy}
                            </p>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={
                              activity.outcome === 'positive' ? 'border-emerald-300 text-emerald-700' :
                              activity.outcome === 'negative' ? 'border-rose-300 text-rose-700' :
                              activity.outcome === 'neutral' ? 'border-slate-300 text-slate-700' :
                              'border-amber-300 text-amber-700'
                            }
                          >
                            {activity.outcome}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 mt-2">{activity.notes}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="email" className="space-y-4">
          {/* Side-by-Side Layout */}
          <div className="grid grid-cols-2 gap-4">
            {/* Left Side - Recommended Use-Cases */}
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 flex flex-col max-h-[800px]">
              <h3 className="mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-600" />
                Recommended Use-Cases
              </h3>

              {/* Scrollable Content - Only Recommended (First 3) */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                <Label className="text-sm text-slate-700">Top Recommendations for This Stakeholder</Label>
                {caseStudies.slice(0, 3).map((caseStudy) => (
                  <div
                    key={caseStudy.id}
                    className="p-3 bg-white rounded-lg border border-purple-200 hover:border-purple-400 transition-all"
                  >
                    <p className="text-sm font-medium text-purple-900">{caseStudy.title}</p>
                    <p className="text-xs text-slate-600 mt-1">{caseStudy.industry}</p>
                    <div className="mt-2 space-y-0.5">
                      {caseStudy.outcomes.slice(0, 2).map((outcome, idx) => (
                        <p key={idx} className="text-xs text-slate-700">
                          • {outcome}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Right Side - Email Composer */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  Email Composer
                </h3>
                <div className="flex items-center gap-2">
                  <Label htmlFor="expand-toggle" className="text-xs text-slate-600">
                    Expand Use Cases
                  </Label>
                  <Switch
                    id="expand-toggle"
                    checked={expandUseCases}
                    onCheckedChange={setExpandUseCases}
                  />
                  <Maximize2 className="w-3.5 h-3.5 text-slate-600" />
                </div>
              </div>

              <div className="space-y-4">
                {/* Selected Use Cases Section */}
                <div>
                  <Label className="text-sm text-slate-700 mb-2 block">Select Use Cases for Email</Label>
                  
                  {/* Searchable Dropdown */}
                  <div className="space-y-3">
                    <Popover open={openDropdown} onOpenChange={setOpenDropdown}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={openDropdown}
                          className="w-full justify-between"
                        >
                          {selectedCaseStudies.length > 0
                            ? `${selectedCaseStudies.length} use case(s) selected`
                            : "Search and select use cases..."}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[400px] p-0">
                        <Command>
                          <CommandInput placeholder="Search use cases..." />
                          <CommandList>
                            <CommandEmpty>No use case found.</CommandEmpty>
                            <CommandGroup>
                              {(expandUseCases ? caseStudies : caseStudies.slice(0, 3)).map((caseStudy) => (
                                <CommandItem
                                  key={caseStudy.id}
                                  value={caseStudy.title}
                                  onSelect={() => {
                                    if (selectedCaseStudies.includes(caseStudy.id)) {
                                      setSelectedCaseStudies(
                                        selectedCaseStudies.filter((id) => id !== caseStudy.id)
                                      );
                                    } else {
                                      setSelectedCaseStudies([...selectedCaseStudies, caseStudy.id]);
                                    }
                                  }}
                                >
                                  <Check
                                    className={`mr-2 h-4 w-4 ${
                                      selectedCaseStudies.includes(caseStudy.id)
                                        ? "opacity-100"
                                        : "opacity-0"
                                    }`}
                                  />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium">{caseStudy.title}</p>
                                    <p className="text-xs text-slate-500">{caseStudy.industry}</p>
                                  </div>
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>

                    {/* Show indicator when more use cases are available */}
                    {!expandUseCases && caseStudies.length > 3 && (
                      <p className="text-xs text-slate-500 italic">
                        Showing 3 of {caseStudies.length} use cases. Toggle "Expand Use Cases" to see all options.
                      </p>
                    )}

                    {/* Compact Selected Display */}
                    {selectedCaseStudies.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-xs text-slate-600">Selected:</Label>
                        {selectedCaseStudies.map((id) => {
                          const caseStudy = caseStudies.find((cs) => cs.id === id);
                          return caseStudy ? (
                            <div
                              key={id}
                              className="p-2 bg-purple-50 rounded-lg border border-purple-200"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-medium text-purple-900 truncate">
                                    {caseStudy.title}
                                  </p>
                                  <p className="text-xs text-slate-600 mt-0.5">
                                    {caseStudy.industry}
                                  </p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    setSelectedCaseStudies(
                                      selectedCaseStudies.filter((cid) => cid !== id)
                                    )
                                  }
                                  className="h-5 w-5 p-0 hover:bg-red-100"
                                >
                                  <X className="h-3 w-3 text-red-600" />
                                </Button>
                              </div>
                            </div>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Custom Instructions */}
                <div>
                  <Label htmlFor="custom-instruction" className="text-sm text-slate-700">
                    Custom Instructions (Optional)
                  </Label>
                  <Textarea
                    id="custom-instruction"
                    value={customInstruction}
                    onChange={(e) => setCustomInstruction(e.target.value)}
                    placeholder="Add any specific points or details you want to emphasize in the email..."
                    rows={3}
                    className="mt-2"
                  />
                </div>

                {/* Draft Email Button */}
                <Button
                  onClick={generateEmail}
                  disabled={isGenerating}
                  className="w-full gap-2 bg-gradient-to-r from-[#1C0047] to-[#FFA497] hover:from-[#2d0066] hover:to-[#ff8a7a]"
                  size="lg"
                >
                  <Sparkles className="w-4 h-4" />
                  {isGenerating ? "Generating Email..." : "Draft Email"}
                </Button>

                {/* Generated Email Display */}
                {(emailSubject || emailBody) && (
                  <>
                    <Separator className="my-4" />

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="email-subject" className="text-sm text-slate-700">
                          Email Subject
                        </Label>
                        <Input
                          id="email-subject"
                          value={emailSubject}
                          onChange={(e) => setEmailSubject(e.target.value)}
                          placeholder="Email subject..."
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email-body" className="text-sm text-slate-700">
                          Email Body
                        </Label>
                        <Textarea
                          id="email-body"
                          value={emailBody}
                          onChange={(e) => setEmailBody(e.target.value)}
                          rows={12}
                          className="mt-2 font-mono text-sm"
                        />
                      </div>

                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setEmailSubject("");
                            setEmailBody("");
                            setCustomInstruction("");
                            setSelectedCaseStudies([]);
                          }}
                          className="flex-1"
                        >
                          Clear All
                        </Button>
                        <Button
                          onClick={() => {
                            // Copy to clipboard functionality
                            navigator.clipboard.writeText(
                              `Subject: ${emailSubject}\n\n${emailBody}`
                            );
                          }}
                          variant="outline"
                          className="flex-1"
                        >
                          Copy to Clipboard
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}