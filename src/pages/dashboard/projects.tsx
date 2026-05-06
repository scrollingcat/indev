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
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { FolderOpen, Plus, Trash2, ExternalLink, Github, Star } from 'lucide-react';
import { toast } from 'sonner';

type Project = {
  id: string; title: string; description?: string; techStack?: string[];
  liveUrl?: string; githubUrl?: string; imageUrl?: string; type: string; featured: boolean;
};

type FormData = Omit<Project, 'id' | 'techStack' | 'featured'> & { techStackInput?: string; featured?: boolean };

const typeLabels: Record<string, string> = {
  web: 'Web App', mobile: 'Mobile App', ml: 'ML / AI', other: 'Other',
};

export default function ProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedType, setSelectedType] = useState('web');
  const [featured, setFeatured] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  async function load() {
    try {
      const res = await fetch('/api/portfolio/projects');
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
      const techStack = data.techStackInput
        ? data.techStackInput.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      const res = await fetch('/api/portfolio/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, techStack, type: selectedType, featured }),
      });
      if (res.ok) {
        toast.success('Project added!');
        reset();
        setFeatured(false);
        setOpen(false);
        load();
      } else {
        toast.error('Failed to add project');
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string) {
    await fetch(`/api/portfolio/projects/${id}`, { method: 'DELETE' });
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success('Project removed');
  }

  return (
    <div className="space-y-6">
      <title>Projects - DevInsight</title>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FolderOpen className="h-6 w-6 text-green-500" /> Projects
          </h1>
          <p className="text-muted-foreground mt-1">Deployed websites, apps, and open-source work</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> Add Project</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add Project</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label>Title *</Label>
                  <Input placeholder="My Awesome App" {...register('title', { required: true })} />
                  {errors.title && <p className="text-xs text-destructive">Required</p>}
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web">Web App</SelectItem>
                      <SelectItem value="mobile">Mobile App</SelectItem>
                      <SelectItem value="ml">ML / AI</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 flex items-end">
                  <div className="flex items-center gap-2">
                    <Switch checked={featured} onCheckedChange={setFeatured} id="featured" />
                    <Label htmlFor="featured">Featured</Label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Live URL</Label>
                  <Input placeholder="https://myapp.com" {...register('liveUrl')} />
                </div>
                <div className="space-y-2">
                  <Label>GitHub URL</Label>
                  <Input placeholder="https://github.com/..." {...register('githubUrl')} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Tech Stack (comma-separated)</Label>
                  <Input placeholder="React, Node.js, PostgreSQL" {...register('techStackInput')} />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label>Description</Label>
                  <Textarea placeholder="What does this project do?" {...register('description')} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add Project'}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-48" />)}</div>
      ) : items.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <FolderOpen className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg mb-1">No projects yet</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Showcase your deployed websites, apps, and open-source contributions
            </p>
            <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Add First Project</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">{item.title}</h3>
                      {item.featured && (
                        <Badge className="text-xs bg-yellow-100 text-yellow-700 border-0">
                          <Star className="h-2.5 w-2.5 mr-1" /> Featured
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-xs">{typeLabels[item.type] || item.type}</Badge>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    {item.liveUrl && (
                      <Button variant="ghost" size="icon" asChild>
                        <a href={item.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {item.githubUrl && (
                      <Button variant="ghost" size="icon" asChild>
                        <a href={item.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={() => deleteItem(item.id)}
                      className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {item.description && (
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                )}
                {item.techStack && item.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {item.techStack.map((t) => (
                      <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
