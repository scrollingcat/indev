import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart3, GitBranch, Code2, TrendingUp, Star, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

type StatsForm = {
  githubStars: number; githubRepos: number; githubFollowers: number; githubContributions: number;
  leetcodeSolved: number; leetcodeEasy: number; leetcodeMedium: number; leetcodeHard: number; leetcodeRating: number;
  codeforcesRating: number; codeforcesMaxRating: number; codeforcesRank: string; codeforcesSolved: number;
};

const cfRankColors: Record<string, string> = {
  newbie: 'bg-gray-100 text-gray-700',
  pupil: 'bg-green-100 text-green-700',
  specialist: 'bg-cyan-100 text-cyan-700',
  expert: 'bg-blue-100 text-blue-700',
  'candidate master': 'bg-purple-100 text-purple-700',
  master: 'bg-orange-100 text-orange-700',
  grandmaster: 'bg-red-100 text-red-700',
};

export default function StatsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState<any>(null);

  const { register, handleSubmit, reset } = useForm<StatsForm>();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/portfolio/profile');
        const data = await res.json();
        if (data.stats) {
          setStats(data.stats);
          reset(data.stats);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reset]);

  async function onSubmit(data: StatsForm) {
    setSaving(true);
    try {
      const res = await fetch('/api/portfolio/stats', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        toast.success('Stats updated!');
        setStats(data);
      } else {
        toast.error('Failed to update stats');
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <title>Coding Stats - DevInsight</title>
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-primary" /> Coding Stats
        </h1>
        <p className="text-muted-foreground mt-1">Manually enter your stats from GitHub, LeetCode, and Codeforces</p>
      </div>

      {/* Stats Preview */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatPreviewCard icon={GitBranch} label="GitHub Repos" value={stats.githubRepos} color="text-gray-700" bg="bg-gray-100" />
          <StatPreviewCard icon={Star} label="GitHub Stars" value={stats.githubStars} color="text-yellow-600" bg="bg-yellow-50" />
          <StatPreviewCard icon={Code2} label="LeetCode Solved" value={stats.leetcodeSolved} color="text-orange-600" bg="bg-orange-50" />
          <StatPreviewCard icon={TrendingUp} label="CF Rating" value={stats.codeforcesRating} color="text-blue-600" bg="bg-blue-50" />
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* GitHub */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <GitBranch className="h-4 w-4" /> GitHub Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <FormField label="Repositories" name="githubRepos" register={register} type="number" />
              <FormField label="Stars" name="githubStars" register={register} type="number" />
              <FormField label="Followers" name="githubFollowers" register={register} type="number" />
              <FormField label="Contributions (yr)" name="githubContributions" register={register} type="number" />
            </div>
          </CardContent>
        </Card>

        {/* LeetCode */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Code2 className="h-4 w-4 text-orange-500" /> LeetCode Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <FormField label="Total Solved" name="leetcodeSolved" register={register} type="number" />
              <FormField label="Easy" name="leetcodeEasy" register={register} type="number" />
              <FormField label="Medium" name="leetcodeMedium" register={register} type="number" />
              <FormField label="Hard" name="leetcodeHard" register={register} type="number" />
              <FormField label="Contest Rating" name="leetcodeRating" register={register} type="number" />
            </div>
            {stats && (
              <div className="flex gap-3 mt-4">
                <div className="flex items-center gap-1.5 text-sm">
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  <span className="text-muted-foreground">Easy: {stats.leetcodeEasy}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                  <span className="text-muted-foreground">Medium: {stats.leetcodeMedium}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="text-muted-foreground">Hard: {stats.leetcodeHard}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Codeforces */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-500" /> Codeforces Stats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <FormField label="Current Rating" name="codeforcesRating" register={register} type="number" />
              <FormField label="Max Rating" name="codeforcesMaxRating" register={register} type="number" />
              <FormField label="Problems Solved" name="codeforcesSolved" register={register} type="number" />
              <div className="space-y-2">
                <Label>Rank</Label>
                <Input placeholder="Expert" {...register('codeforcesRank')} />
              </div>
            </div>
            {stats?.codeforcesRank && (
              <div className="mt-3">
                <Badge className={`capitalize ${cfRankColors[stats.codeforcesRank.toLowerCase()] || 'bg-gray-100 text-gray-700'}`}>
                  {stats.codeforcesRank}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving} size="lg">
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Stats
          </Button>
        </div>
      </form>
    </div>
  );
}

function FormField({ label, name, register, type = 'text' }: any) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type={type} min={0} placeholder="0" {...register(name, { valueAsNumber: type === 'number' })} />
    </div>
  );
}

function StatPreviewCard({ icon: Icon, label, value, color, bg }: any) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className={`h-9 w-9 rounded-lg ${bg} flex items-center justify-center mb-2`}>
          <Icon className={`h-4 w-4 ${color}`} />
        </div>
        <div className="text-2xl font-bold">{value ?? 0}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </CardContent>
    </Card>
  );
}
