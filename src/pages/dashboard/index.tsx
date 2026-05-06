import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSession } from '@/lib/auth/auth-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Trophy, Award, BarChart3, FolderOpen, GraduationCap,
  GitBranch, Code2, TrendingUp, ArrowRight, Plus, Share2, ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';

type ProfileData = {
  profile: any;
  stats: any;
};

export default function DashboardOverview() {
  const { data: session } = useSession();
  const [data, setData] = useState<ProfileData | null>(null);
  const [counts, setCounts] = useState({ achievements: 0, certifications: 0, projects: 0, education: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [profileRes, achRes, certRes, projRes, eduRes] = await Promise.all([
          fetch('/api/portfolio/profile'),
          fetch('/api/portfolio/achievements'),
          fetch('/api/portfolio/certifications'),
          fetch('/api/portfolio/projects'),
          fetch('/api/portfolio/education'),
        ]);
        const [profile, ach, cert, proj, edu] = await Promise.all([
          profileRes.json(),
          achRes.json(),
          certRes.json(),
          projRes.json(),
          eduRes.json(),
        ]);
        setData(profile);
        setCounts({
          achievements: Array.isArray(ach) ? ach.length : 0,
          certifications: Array.isArray(cert) ? cert.length : 0,
          projects: Array.isArray(proj) ? proj.length : 0,
          education: Array.isArray(edu) ? edu.length : 0,
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Portfolio completeness
  const completenessItems = [
    { label: 'Profile info', done: !!(data?.profile?.bio && data?.profile?.university) },
    { label: 'Education', done: counts.education > 0 },
    { label: 'Achievements', done: counts.achievements > 0 },
    { label: 'Certifications', done: counts.certifications > 0 },
    { label: 'Projects', done: counts.projects > 0 },
    { label: 'Coding stats', done: !!(data?.stats?.githubRepos || data?.stats?.leetcodeSolved) },
  ];
  const completeness = Math.round((completenessItems.filter((i) => i.done).length / completenessItems.length) * 100);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <title>Dashboard - DevInsight</title>

      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back, {session?.user?.name?.split(' ')[0] || 'there'}
          </h1>
          <p className="text-muted-foreground mt-1">Here's an overview of your portfolio.</p>
        </div>
        {data?.profile?.githubUsername && data?.profile?.isPublic && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild className="gap-1.5">
              <Link to={`/u/${data.profile.githubUsername}`} target="_blank">
                <ExternalLink className="h-3.5 w-3.5" /> View Public Profile
              </Link>
            </Button>
            <Button
              variant="ghost" size="sm"
              className="gap-1.5"
              onClick={() => {
                const url = `${window.location.origin}/u/${data.profile.githubUsername}`;
                navigator.clipboard.writeText(url);
                toast.success('Profile link copied!');
              }}
            >
              <Share2 className="h-3.5 w-3.5" /> Copy Link
            </Button>
          </div>
        )}
      </div>

      {/* Portfolio Completeness */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Portfolio Completeness</CardTitle>
            <Badge variant={completeness === 100 ? 'default' : 'secondary'}>{completeness}%</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={completeness} className="h-2 mb-4" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {completenessItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-sm">
                <div className={`h-2 w-2 rounded-full ${item.done ? 'bg-primary' : 'bg-muted-foreground/30'}`} />
                <span className={item.done ? 'text-foreground' : 'text-muted-foreground'}>{item.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Trophy}
          label="Achievements"
          value={counts.achievements}
          href="/dashboard/achievements"
          color="text-yellow-500"
          bg="bg-yellow-50"
        />
        <StatCard
          icon={Award}
          label="Certifications"
          value={counts.certifications}
          href="/dashboard/certifications"
          color="text-blue-500"
          bg="bg-blue-50"
        />
        <StatCard
          icon={FolderOpen}
          label="Projects"
          value={counts.projects}
          href="/dashboard/projects"
          color="text-green-500"
          bg="bg-green-50"
        />
        <StatCard
          icon={GraduationCap}
          label="Education"
          value={counts.education}
          href="/dashboard/education"
          color="text-purple-500"
          bg="bg-purple-50"
        />
      </div>

      {/* Coding Stats Preview */}
      {data?.stats ? (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                Coding Stats
              </CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard/stats">
                  Update <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MiniStat icon={GitBranch} label="GitHub Repos" value={data.stats.githubRepos} />
              <MiniStat icon={TrendingUp} label="Contributions" value={data.stats.githubContributions} />
              <MiniStat icon={Code2} label="LeetCode Solved" value={data.stats.leetcodeSolved} />
              <MiniStat icon={BarChart3} label="CF Rating" value={data.stats.codeforcesRating} />
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-10 text-center">
            <BarChart3 className="h-10 w-10 text-muted-foreground mb-3" />
            <p className="font-medium mb-1">No coding stats yet</p>
            <p className="text-sm text-muted-foreground mb-4">Add your GitHub, LeetCode, and Codeforces stats</p>
            <Button size="sm" asChild>
              <Link to="/dashboard/stats">
                <Plus className="mr-2 h-4 w-4" /> Add Stats
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, href, color, bg }: any) {
  return (
    <Link to={href}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4">
          <div className={`h-10 w-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
            <Icon className={`h-5 w-5 ${color}`} />
          </div>
          <div className="text-2xl font-bold">{value}</div>
          <div className="text-sm text-muted-foreground">{label}</div>
        </CardContent>
      </Card>
    </Link>
  );
}

function MiniStat({ icon: Icon, label, value }: any) {
  return (
    <div className="text-center">
      <Icon className="h-4 w-4 text-primary mx-auto mb-1" />
      <div className="text-xl font-bold">{value ?? 0}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-32 w-full" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />)}
      </div>
    </div>
  );
}
