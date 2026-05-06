import { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Github, Linkedin, Globe, Code2, TrendingUp, Loader2, Plus, X, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { useSession } from '@/lib/auth/auth-client';

type ProfileForm = {
  name: string; bio: string; university: string; graduationYear: number;
  major: string; linkedinUrl: string; githubUsername: string;
  leetcodeUsername: string; codeforcesUsername: string; websiteUrl: string;
  isPublic: boolean;
};

type Skill = { id: string; skill: string; level: string };

const LEVEL_OPTIONS = ['beginner', 'intermediate', 'advanced', 'expert'];
const levelColors: Record<string, string> = {
  beginner: 'bg-gray-100 text-gray-600',
  intermediate: 'bg-blue-100 text-blue-700',
  advanced: 'bg-purple-100 text-purple-700',
  expert: 'bg-orange-100 text-orange-700',
};

const POPULAR_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C', 'Go', 'Rust',
  'React', 'Node.js', 'Django', 'Spring Boot', 'FastAPI', 'Next.js',
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch',
  'SQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes',
  'AWS', 'Data Structures', 'Algorithms', 'System Design',
];

export default function ProfilePage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isPublic, setIsPublic] = useState(true);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [skillLevel, setSkillLevel] = useState('intermediate');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const skillInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, reset } = useForm<ProfileForm>();

  useEffect(() => {
    async function load() {
      try {
        const [profileRes, skillsRes] = await Promise.all([
          fetch('/api/portfolio/profile'),
          fetch('/api/portfolio/skills'),
        ]);
        const [profileData, skillsData] = await Promise.all([profileRes.json(), skillsRes.json()]);
        if (profileData.profile) {
          reset(profileData.profile);
          setIsPublic(profileData.profile.isPublic ?? true);
        }
        if (Array.isArray(skillsData)) setSkills(skillsData);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reset]);

  async function onSubmit(data: ProfileForm) {
    setSaving(true);
    try {
      const res = await fetch('/api/portfolio/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, isPublic }),
      });
      if (res.ok) toast.success('Profile updated!');
      else toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  }

  async function addSkill(name: string, level = skillLevel) {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (skills.some((s) => s.skill.toLowerCase() === trimmed.toLowerCase())) {
      toast.error('Skill already added');
      return;
    }
    try {
      const res = await fetch('/api/portfolio/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skill: trimmed, level }),
      });
      if (res.ok) {
        const { id } = await res.json();
        setSkills((prev) => [...prev, { id, skill: trimmed, level }]);
        setSkillInput('');
        setShowSuggestions(false);
        toast.success(`Added "${trimmed}"`);
      }
    } catch {
      toast.error('Failed to add skill');
    }
  }

  async function removeSkill(id: string) {
    await fetch(`/api/portfolio/skills/${id}`, { method: 'DELETE' });
    setSkills((prev) => prev.filter((s) => s.id !== id));
  }

  const filteredSuggestions = POPULAR_SKILLS.filter(
    (s) =>
      skillInput.length > 0 &&
      s.toLowerCase().includes(skillInput.toLowerCase()) &&
      !skills.some((sk) => sk.skill.toLowerCase() === s.toLowerCase())
  ).slice(0, 6);

  const initials = session?.user?.name
    ? session.user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6 max-w-2xl">
      <title>Profile - DevInsight</title>
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <User className="h-6 w-6 text-primary" /> Profile
        </h1>
        <p className="text-muted-foreground mt-1">Manage your public portfolio profile</p>
      </div>

      {/* Avatar */}
      <Card>
        <CardContent className="p-5 flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-primary text-primary-foreground text-xl">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{session?.user?.name}</p>
            <p className="text-sm text-muted-foreground">{session?.user?.email}</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Label htmlFor="public-toggle" className="text-sm">Public Profile</Label>
            <Switch id="public-toggle" checked={isPublic} onCheckedChange={setIsPublic} />
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Info */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input {...register('name')} />
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea placeholder="Tell recruiters about yourself..." {...register('bio')} rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>University</Label>
                <Input placeholder="MIT" {...register('university')} />
              </div>
              <div className="space-y-2">
                <Label>Major</Label>
                <Input placeholder="Computer Science" {...register('major')} />
              </div>
              <div className="space-y-2">
                <Label>Graduation Year</Label>
                <Input type="number" placeholder="2026" {...register('graduationYear')} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Platform Usernames */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Platform Usernames</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Github className="h-4 w-4" /> GitHub Username
                </Label>
                <Input placeholder="octocat" {...register('githubUsername')} />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-orange-500" /> LeetCode Username
                </Label>
                <Input placeholder="leetcoder" {...register('leetcodeUsername')} />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-500" /> Codeforces Username
                </Label>
                <Input placeholder="tourist" {...register('codeforcesUsername')} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Links */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-blue-600" /> LinkedIn URL
              </Label>
              <Input placeholder="https://linkedin.com/in/..." {...register('linkedinUrl')} />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Globe className="h-4 w-4" /> Personal Website
              </Label>
              <Input placeholder="https://yoursite.com" {...register('websiteUrl')} />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving} size="lg">
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Profile
          </Button>
        </div>
      </form>

      {/* Skills — outside form, managed separately */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-500" /> Skills
            <Badge variant="secondary" className="ml-1">{skills.length}</Badge>
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-0.5">
            Add your technical skills so recruiters can find you by technology
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add skill row */}
          <div className="flex gap-2 relative">
            <div className="relative flex-1">
              <Input
                ref={skillInputRef}
                placeholder="e.g. Python, React, Machine Learning..."
                value={skillInput}
                onChange={(e) => { setSkillInput(e.target.value); setShowSuggestions(true); }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); }
                  if (e.key === 'Escape') setShowSuggestions(false);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              />
              {showSuggestions && filteredSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-card border border-border rounded-lg shadow-lg overflow-hidden">
                  {filteredSuggestions.map((s) => (
                    <button
                      key={s}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors"
                      onMouseDown={() => addSkill(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Select value={skillLevel} onValueChange={setSkillLevel}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LEVEL_OPTIONS.map((l) => (
                  <SelectItem key={l} value={l} className="capitalize">{l}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={() => addSkill(skillInput)} size="icon" variant="outline">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Current skills */}
          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <Badge
                  key={s.id}
                  className={`gap-1.5 pr-1 text-sm border-0 ${levelColors[s.level] || 'bg-gray-100 text-gray-600'}`}
                >
                  {s.skill}
                  <span className="text-xs opacity-60 capitalize">({s.level})</span>
                  <button
                    onClick={() => removeSkill(s.id)}
                    className="hover:opacity-70 ml-0.5 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              No skills added yet. Add skills to appear in recruiter searches.
            </p>
          )}

          {/* Quick-add popular skills */}
          <div>
            <p className="text-xs text-muted-foreground mb-2">Quick add popular skills:</p>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_SKILLS.filter((s) => !skills.some((sk) => sk.skill.toLowerCase() === s.toLowerCase())).slice(0, 16).map((s) => (
                <button
                  key={s}
                  onClick={() => addSkill(s)}
                  className="text-xs px-2.5 py-1 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
                >
                  + {s}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
