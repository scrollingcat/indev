import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, Plus, Trash2, ExternalLink, Calendar, Users } from 'lucide-react';
import { toast } from 'sonner';

type Achievement = {
  id: string; title: string; type: string; position?: string;
  organizer?: string; description?: string; date?: string;
  proofUrl?: string; teamSize?: number;
};

type FormData = Omit<Achievement, 'id'>;

const typeColors: Record<string, string> = {
  hackathon: 'bg-orange-100 text-orange-700',
  award: 'bg-yellow-100 text-yellow-700',
  competition: 'bg-blue-100 text-blue-700',
  other: 'bg-gray-100 text-gray-700',
};

export default function AchievementsPage() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedType, setSelectedType] = useState('hackathon');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  async function load() {
    try {
      const res = await fetch('/api/portfolio/achievements');
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function onSubmit(data: FormData) {
    setSaving(true);
    try {
      const res = await fetch('/api/portfolio/achievements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, type: selectedType }),
      });
      if (res.ok) {
        toast.success('Achievement added!');
        reset();
        setOpen(false);
        load();
      } else {
        toast.error('Failed to add achievement');
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string) {
    await fetch(`/api/portfolio/achievements/${id}`, { method: 'DELETE' });
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success('Achievement removed');
  }

  return (
    <div className="space-y-6">
      <title>Achievements - DevInsight</title>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" /> Achievements
          </h1>
          <p className="text-muted-foreground mt-1">Hackathons, awards, and competitions</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> Add Achievement</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Achievement</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label>Title *</Label>
                  <Input placeholder="HackMIT 2026" {...register('title', { required: true })} />
                  {errors.title && <p className="text-xs text-destructive">Required</p>}
                </div>
                <div className="space-y-2">
                  <Label>Type *</Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hackathon">Hackathon</SelectItem>
                      <SelectItem value="award">Award</SelectItem>
                      <SelectItem value="competition">Competition</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Position</Label>
                  <Input placeholder="1st Place" {...register('position')} />
                </div>
                <div className="space-y-2">
                  <Label>Organizer</Label>
                  <Input placeholder="MIT" {...register('organizer')} />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" {...register('date')} />
                </div>
                <div className="space-y-2">
                  <Label>Team Size</Label>
                  <Input type="number" min={1} placeholder="3" {...register('teamSize')} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Proof URL</Label>
                  <Input placeholder="https://devpost.com/..." {...register('proofUrl')} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Description</Label>
                  <Textarea placeholder="What did you build? What problem did you solve?" {...register('description')} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add Achievement'}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid gap-4">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32" />)}</div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title="No achievements yet"
          description="Add your hackathon wins, awards, and competition results"
          onAdd={() => setOpen(true)}
        />
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${typeColors[item.type] || typeColors.other}`}>
                        {item.type}
                      </span>
                      {item.position && (
                        <Badge variant="outline" className="text-xs">{item.position}</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                      {item.organizer && <span>{item.organizer}</span>}
                      {item.date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </span>
                      )}
                      {item.teamSize && (
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          Team of {item.teamSize}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{item.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {item.proofUrl && (
                      <Button variant="ghost" size="icon" asChild>
                        <a href={item.proofUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={() => deleteItem(item.id)}
                      className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, title, description, onAdd }: any) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <Icon className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="font-semibold text-lg mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-sm">{description}</p>
        <Button onClick={onAdd}><Plus className="mr-2 h-4 w-4" /> Add First Entry</Button>
      </CardContent>
    </Card>
  );
}
