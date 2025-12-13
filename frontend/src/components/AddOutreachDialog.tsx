import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { OutreachActivity } from '../types/stakeholder';
import { Plus, Calendar } from 'lucide-react';

interface AddOutreachDialogProps {
  stakeholderId: string;
  onAdd: (activity: Omit<OutreachActivity, 'id'>) => void;
}

export function AddOutreachDialog({ stakeholderId, onAdd }: AddOutreachDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: 'email' as 'email' | 'call' | 'meeting' | 'linkedin',
    subject: '',
    outcome: 'neutral' as 'positive' | 'neutral' | 'negative' | 'no-response',
    notes: '',
    performedBy: 'Shubham',
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const activity: Omit<OutreachActivity, 'id'> = {
      stakeholderId,
      type: formData.type,
      subject: formData.subject || undefined,
      outcome: formData.outcome,
      notes: formData.notes,
      performedBy: formData.performedBy,
      date: new Date(formData.date)
    };

    onAdd(activity);
    
    // Reset form
    setFormData({
      type: 'email',
      subject: '',
      outcome: 'neutral',
      notes: '',
      performedBy: 'Shubham',
      date: new Date().toISOString().split('T')[0]
    });
    
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-[#1C0047] hover:bg-[#2d0066] text-white">
          <Plus className="w-4 h-4" />
          Log Outreach
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Log Outreach Activity</DialogTitle>
          <DialogDescription>
            Record a new outreach activity to track your engagement with this stakeholder.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Activity Type</Label>
              <Select 
                value={formData.type} 
                onValueChange={(value: any) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="call">Phone Call</SelectItem>
                  <SelectItem value="meeting">Meeting</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="outcome">Outcome</Label>
              <Select 
                value={formData.outcome} 
                onValueChange={(value: any) => setFormData({ ...formData, outcome: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="negative">Negative</SelectItem>
                  <SelectItem value="no-response">No Response</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject/Title (Optional)</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="e.g., Q4 Strategy Discussion, Follow-up on Demo"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="performedBy">Performed By</Label>
              <Input
                id="performedBy"
                value={formData.performedBy}
                onChange={(e) => setFormData({ ...formData, performedBy: e.target.value })}
                placeholder="Your name"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Describe the interaction, key takeaways, next steps..."
              rows={4}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Save Activity
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}