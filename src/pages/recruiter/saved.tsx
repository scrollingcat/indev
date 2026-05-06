import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Bookmark, Trash2, ArrowRight, GraduationCap, Code2, TrendingUp, GitBranch, Search,
} from 'lucide-react';
import { toast } from 'sonner';

type SavedCandidate = {
  id: string; name: string; university?: string; major?: string;
  graduationYear?: number; bio?: string; stats: any;
  savedInfo: { id: string; label: string; savedAt: string };
};

const labelColors: Record<string, string> = {
  shortlisted: 'bg-blue-100 text-blue-700',
  interviewing: 'bg-yellow-100 text-yellow-700',
  offered: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

const allLabels = ['all', 'shortlisted', 'interviewing', 'offered', 'rejected'];

export default function SavedCandidatesPage() {
  const [candidates, setCandidates] = useState<SavedCandidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  async function load() {
    try {
      const res = await fetch('/api/recruiter/saved');
      const data = await res.json();
      setCandidates(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function removeCandidate(savedId: string) {
    await fetch(`/api/recruiter/saved/${savedId}`, { method: 'DELETE' });
    setCandidates((prev) => prev.filter((c) => c.savedInfo.id !== savedId));
    toast.success('Candidate removed from saved list');
  }

  const filtered = activeTab === 'all'
    ? candidates
    : candidates.filter((c) => c.savedInfo.label === activeTab);

  const countByLabel = (label: string) =>
    label === 'all' ? candidates.length : candidates.filter((c) => c.savedInfo.label === label).length;

  return (
    <div className="space-y-6">
      <title>Saved Candidates - DevInsight</title>

      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Bookmark className="h-6 w-6 text-green-500" /> Saved Candidates
        </h1>
        <p className="text-muted-foreground mt-1">Your shortlisted, interviewing, and tracked candidates</p>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32" />)}</div>
      ) : candidates.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Bookmark className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="font-semibold text-lg mb-1">No saved candidates yet</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Browse candidates and save the ones you're interested in
            </p>
            <Button asChild>
              <Link to="/recruiter/search">
                <Search className="mr-2 h-4 w-4" /> Find Candidates
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="flex-wrap h-auto gap-1">
            {allLabels.map((label) => (
              <TabsTrigger key={label} value={label} className="capitalize">
                {label}
                <Badge variant="secondary" className="ml-1.5 h-5 px-1.5 text-xs">
                  {countByLabel(label)}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          {allLabels.map((label) => (
            <TabsContent key={label} value={label} className="mt-4">
              {filtered.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No candidates in this category
                </p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filtered.map((c) => (
                    <SavedCandidateCard
                      key={c.id}
                      candidate={c}
                      onRemove={removeCandidate}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}

function SavedCandidateCard({ candidate: c, onRemove }: {
  candidate: SavedCandidate;
  onRemove: (savedId: string) => void;
}) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="font-semibold text-primary">
                {c.name?.charAt(0)?.toUpperCase() || '?'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold truncate">{c.name}</h3>
                <Badge className={`text-xs capitalize ${labelColors[c.savedInfo.label] || 'bg-gray-100 text-gray-700'}`}>
                  {c.savedInfo.label}
                </Badge>
              </div>
              {(c.university || c.major) && (
                <p className="text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5">
                  <GraduationCap className="h-3 w-3 flex-shrink-0" />
                  {[c.university, c.major].filter(Boolean).join(' · ')}
                  {c.graduationYear && ` · ${c.graduationYear}`}
                </p>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(c.savedInfo.id)}
            className="text-muted-foreground hover:text-destructive flex-shrink-0"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        {c.bio && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{c.bio}</p>
        )}

        {c.stats && (
          <div className="flex gap-4 text-xs text-muted-foreground mb-3">
            {c.stats.githubRepos > 0 && (
              <span className="flex items-center gap-1">
                <GitBranch className="h-3 w-3" /> {c.stats.githubRepos} repos
              </span>
            )}
            {c.stats.leetcodeSolved > 0 && (
              <span className="flex items-center gap-1">
                <Code2 className="h-3 w-3 text-orange-500" /> {c.stats.leetcodeSolved} LC
              </span>
            )}
            {c.stats.codeforcesRating > 0 && (
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-blue-500" /> CF {c.stats.codeforcesRating}
              </span>
            )}
          </div>
        )}

        <div className="flex justify-between items-center">
          <p className="text-xs text-muted-foreground">
            Saved {new Date(c.savedInfo.savedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
          <Button variant="ghost" size="sm" asChild>
            <Link to={`/recruiter/candidate/${c.id}`}>
              View Profile <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
