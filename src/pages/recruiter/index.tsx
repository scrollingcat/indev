import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSession } from '@/lib/auth/auth-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Search, Bookmark, Users, FileText, ArrowRight, TrendingUp } from 'lucide-react';

type OverviewStats = {
  savedCandidates: number;
  notesAdded: number;
  totalStudents: number;
};

export default function RecruiterOverview() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [recentSaved, setRecentSaved] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [statsRes, savedRes] = await Promise.all([
          fetch('/api/recruiter/stats'),
          fetch('/api/recruiter/saved'),
        ]);
        const [statsData, savedData] = await Promise.all([statsRes.json(), savedRes.json()]);
        setStats(statsData);
        setRecentSaved(Array.isArray(savedData) ? savedData.slice(0, 5) : []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <OverviewSkeleton />;

  return (
    <div className="space-y-6">
      <title>Recruiter Dashboard - DevInsight</title>

      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">
          Welcome, {session?.user?.name?.split(' ')[0] || 'Recruiter'}
        </h1>
        <p className="text-muted-foreground mt-1">
          Discover and evaluate top student talent on DevInsight.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={Users}
          label="Students on Platform"
          value={stats?.totalStudents ?? 0}
          color="text-blue-500"
          bg="bg-blue-50"
          href="/recruiter/search"
        />
        <StatCard
          icon={Bookmark}
          label="Saved Candidates"
          value={stats?.savedCandidates ?? 0}
          color="text-green-500"
          bg="bg-green-50"
          href="/recruiter/saved"
        />
        <StatCard
          icon={FileText}
          label="Evaluations Written"
          value={stats?.notesAdded ?? 0}
          color="text-purple-500"
          bg="bg-purple-50"
          href="/recruiter/saved"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors">
          <CardContent className="p-6">
            <Search className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold text-lg mb-1">Find Candidates</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Search and filter students by university, major, LeetCode score, Codeforces rating, and more.
            </p>
            <Button asChild>
              <Link to="/recruiter/search">
                Browse Candidates <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50/50 hover:bg-green-50 transition-colors">
          <CardContent className="p-6">
            <Bookmark className="h-8 w-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-lg mb-1">Saved Candidates</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Review your shortlisted candidates, add evaluation notes, and track your hiring pipeline.
            </p>
            <Button variant="outline" asChild>
              <Link to="/recruiter/saved">
                View Saved <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Saved */}
      {recentSaved.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Recently Saved
              </CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/recruiter/saved">
                  View all <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentSaved.map((c) => (
                <Link
                  key={c.id}
                  to={`/recruiter/candidate/${c.id}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-primary">
                      {c.name?.charAt(0)?.toUpperCase() || '?'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{c.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {[c.university, c.major].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {c.savedInfo?.label && (
                      <Badge variant="secondary" className="text-xs capitalize">
                        {c.savedInfo.label}
                      </Badge>
                    )}
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, bg, href }: any) {
  return (
    <Link to={href}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-5">
          <div className={`h-10 w-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
            <Icon className={`h-5 w-5 ${color}`} />
          </div>
          <div className="text-3xl font-bold">{value}</div>
          <div className="text-sm text-muted-foreground mt-0.5">{label}</div>
        </CardContent>
      </Card>
    </Link>
  );
}

function OverviewSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-64" />
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28" />)}
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[...Array(2)].map((_, i) => <Skeleton key={i} className="h-40" />)}
      </div>
    </div>
  );
}
