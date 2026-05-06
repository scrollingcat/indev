import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { GraduationCap, Plus, Trash2, Calendar } from 'lucide-react';
import { toast } from 'sonner';

type Education = {
  id: string; institution: string; degree: string; field?: string;
  startYear?: number; endYear?: number; gpa?: string; description?: string;
};

type FormData = Omit<Education, 'id'>;

export default function EducationPage() {
  const [items, setItems] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  async function load() {
    try {
      const res = await fetch('/api/portfolio/education');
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
      const res = await fetch('/api/portfolio/education', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success('Education added!');
        reset();
        setOpen(false);
        load();
      } else {
        toast.error('Failed to add education');
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string) {
    await fetch(`/api/portfolio/education/${id}`, { method: 'DELETE' });
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success('Education removed');
  }

  return (
    <div className="space-y-6">
      <title>Education - DevInsight</title>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-purple-500" /> Education
          </h1>
          <p className="text-muted-foreground mt-1">Academic qualifications and degrees</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> Add Education</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Education</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label>Institution *</Label>
                  <Input placeholder="Massachusetts Institute of Technology" {...register('institution', { required: true })} />
                  {errors.institution && <p className="text-xs text-destructive">Required</p>}
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Degree *</Label>
                  <Input placeholder="Bachelor of Science" {...register('degree', { required: true })} />
                  {errors.degree && <p className="text-xs text-destructive">Required</p>}
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Field of Study</Label>
                  <Input placeholder="Computer Science" {...register('field')} />
                </div>
                <div className="space-y-2">
                  <Label>Start Year</Label>
                  <Input type="number" placeholder="2022" {...register('startYear')} />
                </div>
                <div className="space-y-2">
                  <Label>End Year</Label>
                  <Input type="number" placeholder="2026" {...register('endYear')} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>GPA</Label>
                  <Input placeholder="3.9 / 4.0" {...register('gpa')} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Relevant coursework, activities, honors..." {...register('description')} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add Education'}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(2)].map((_, i) => <Skeleton key={i} className="h-36" />)}</div>
      ) : items.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <GraduationCap className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg mb-1">No education added yet</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Add your degrees, diplomas, and academic qualifications
            </p>
            <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Add Education</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4 flex-1 min-w-0">
                    <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg leading-tight">{item.institution}</h3>
                      <p className="text-muted-foreground">
                        {item.degree}{item.field ? ` · ${item.field}` : ''}
                      </p>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        {(item.startYear || item.endYear) && (
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {item.startYear} – {item.endYear || 'Present'}
                          </span>
                        )}
                        {item.gpa && (
                          <Badge variant="secondary" className="text-xs">GPA: {item.gpa}</Badge>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{item.description}</p>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteItem(item.id)}
                    className="text-muted-foreground hover:text-destructive flex-shrink-0">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
