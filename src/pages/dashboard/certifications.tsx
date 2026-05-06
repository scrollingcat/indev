import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Award, Plus, Trash2, ExternalLink, Calendar } from 'lucide-react';
import { toast } from 'sonner';

type Certification = {
  id: string; title: string; issuer: string; issueDate?: string;
  expiryDate?: string; credentialId?: string; credentialUrl?: string;
  skills?: string[];
};

type FormData = Omit<Certification, 'id' | 'skills'> & { skillsInput?: string };

export default function CertificationsPage() {
  const [items, setItems] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  async function load() {
    try {
      const res = await fetch('/api/portfolio/certifications');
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
      const skills = data.skillsInput
        ? data.skillsInput.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      const res = await fetch('/api/portfolio/certifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, skills }),
      });
      if (res.ok) {
        toast.success('Certification added!');
        reset();
        setOpen(false);
        load();
      } else {
        toast.error('Failed to add certification');
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string) {
    await fetch(`/api/portfolio/certifications/${id}`, { method: 'DELETE' });
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success('Certification removed');
  }

  return (
    <div className="space-y-6">
      <title>Certifications - DevInsight</title>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Award className="h-6 w-6 text-blue-500" /> Certifications
          </h1>
          <p className="text-muted-foreground mt-1">Professional certifications and courses</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> Add Certification</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Certification</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label>Title *</Label>
                  <Input placeholder="AWS Solutions Architect" {...register('title', { required: true })} />
                  {errors.title && <p className="text-xs text-destructive">Required</p>}
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Issuer *</Label>
                  <Input placeholder="Amazon Web Services" {...register('issuer', { required: true })} />
                  {errors.issuer && <p className="text-xs text-destructive">Required</p>}
                </div>
                <div className="space-y-2">
                  <Label>Issue Date</Label>
                  <Input type="date" {...register('issueDate')} />
                </div>
                <div className="space-y-2">
                  <Label>Expiry Date</Label>
                  <Input type="date" {...register('expiryDate')} />
                </div>
                <div className="space-y-2">
                  <Label>Credential ID</Label>
                  <Input placeholder="ABC-12345" {...register('credentialId')} />
                </div>
                <div className="space-y-2">
                  <Label>Credential URL</Label>
                  <Input placeholder="https://..." {...register('credentialUrl')} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Skills (comma-separated)</Label>
                  <Input placeholder="AWS, Cloud, DevOps" {...register('skillsInput')} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add Certification'}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid gap-4">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28" />)}</div>
      ) : items.length === 0 ? (
        <EmptyState onAdd={() => setOpen(true)} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Award className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold leading-tight">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.issuer}</p>
                      </div>
                    </div>
                    {item.issueDate && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                        <Calendar className="h-3 w-3" />
                        Issued {new Date(item.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        {item.expiryDate && ` · Expires ${new Date(item.expiryDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`}
                      </div>
                    )}
                    {item.skills && item.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.skills.map((s) => (
                          <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    {item.credentialUrl && (
                      <Button variant="ghost" size="icon" asChild>
                        <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer">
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

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <Award className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="font-semibold text-lg mb-1">No certifications yet</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-sm">
          Add your AWS, Google Cloud, Coursera, or other certifications
        </p>
        <Button onClick={onAdd}><Plus className="mr-2 h-4 w-4" /> Add First Certification</Button>
      </CardContent>
    </Card>
  );
}
