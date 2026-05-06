import { useState, useCallback, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Search, Bookmark, BookmarkCheck, GraduationCap, Code2, TrendingUp,
  GitBranch, ArrowRight, X, SlidersHorizontal, Star, Plus, RotateCcw,
  ChevronDown, ChevronUp, Users, Filter,
} from 'lucide-react';
import { toast } from 'sonner';

// ─── Types ────────────────────────────────────────────────────────────────────

type Skill = { skill: string; level: string };

type Candidate = {
  id: string; name: string; university?: string; major?: string;
  graduationYear?: number; bio?: string;
  githubUsername?: string; leetcodeUsername?: string; codeforcesUsername?: string;
  linkedinUrl?: string; websiteUrl?: string;
  stats: {
    githubRepos?: number; githubStars?: number; githubContributions?: number;
    leetcodeSolved?: number; leetcodeEasy?: number; leetcodeMedium?: number; leetcodeHard?: number; leetcodeRating?: number;
    codeforcesRating?: number; codeforcesMaxRating?: number; codeforcesRank?: string; codeforcesSolved?: number;
  } | null;
  skills: Skill[];
  savedLabel: string | null;
};

type Filters = {
  q: string;
  university: string;
  major: string;
  gradYear: string;
  skills: string[];
  minLeetcode: string;
  maxLeetcode: string;
  minCfRating: string;
  maxCfRating: string;
  minGithubRepos: string;
  minGithubStars: string;
  hasGithub: boolean;
  hasLeetcode: boolean;
  hasCodeforces: boolean;
  sortBy: string;
};

const defaultFilters: Filters = {
  q: '', university: '', major: '', gradYear: '',
  skills: [],
  minLeetcode: '', maxLeetcode: '',
  minCfRating: '', maxCfRating: '',
  minGithubRepos: '', minGithubStars: '',
  hasGithub: false, hasLeetcode: false, hasCodeforces: false,
  sortBy: 'recent',
};

const labelColors: Record<string, string> = {
  shortlisted: 'bg-blue-100 text-blue-700 border-blue-200',
  interviewing: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  offered: 'bg-green-100 text-green-700 border-green-200',
  rejected: 'bg-red-100 text-red-700 border-red-200',
};

const levelColors: Record<string, string> = {
  beginner: 'bg-gray-100 text-gray-600',
  intermediate: 'bg-blue-100 text-blue-700',
  advanced: 'bg-purple-100 text-purple-700',
  expert: 'bg-orange-100 text-orange-700',
};

// Popular skill suggestions
const POPULAR_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C', 'Go', 'Rust',
  'React', 'Node.js', 'Django', 'Spring Boot', 'FastAPI', 'Next.js',
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch',
  'SQL', 'MongoDB', 'PostgreSQL', 'Redis',
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure',
  'Data Structures', 'Algorithms', 'System Design',
  'Android', 'iOS', 'Flutter', 'React Native',
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function RecruiterSearchPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [skillInput, setSkillInput] = useState('');
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const skillInputRef = useRef<HTMLInputElement>(null);

  const activeFilterCount = [
    filters.university, filters.major, filters.gradYear,
    filters.minLeetcode, filters.maxLeetcode,
    filters.minCfRating, filters.maxCfRating,
    filters.minGithubRepos, filters.minGithubStars,
  ].filter(Boolean).length
    + filters.skills.length
    + (filters.hasGithub ? 1 : 0)
    + (filters.hasLeetcode ? 1 : 0)
    + (filters.hasCodeforces ? 1 : 0);

  const search = useCallback(async (page = 1) => {
    setLoading(true);
    setSearched(true);
    setCurrentPage(page);
    try {
      const params = new URLSearchParams();
      if (filters.q) params.set('q', filters.q);
      if (filters.university) params.set('university', filters.university);
      if (filters.major) params.set('major', filters.major);
      if (filters.gradYear) params.set('gradYear', filters.gradYear);
      if (filters.skills.length > 0) params.set('skills', filters.skills.join(','));
      if (filters.minLeetcode) params.set('minLeetcode', filters.minLeetcode);
      if (filters.maxLeetcode) params.set('maxLeetcode', filters.maxLeetcode);
      if (filters.minCfRating) params.set('minCfRating', filters.minCfRating);
      if (filters.maxCfRating) params.set('maxCfRating', filters.maxCfRating);
      if (filters.minGithubRepos) params.set('minGithubRepos', filters.minGithubRepos);
      if (filters.minGithubStars) params.set('minGithubStars', filters.minGithubStars);
      if (filters.hasGithub) params.set('hasGithub', 'true');
      if (filters.hasLeetcode) params.set('hasLeetcode', 'true');
      if (filters.hasCodeforces) params.set('hasCodeforces', 'true');
      params.set('sortBy', filters.sortBy);
      params.set('page', String(page));
      params.set('limit', '20');

      const res = await fetch(`/api/recruiter/candidates?${params}`);
      const data = await res.json();
      setCandidates(data.candidates || []);
      setTotal(data.total || 0);
      setPages(data.pages || 1);
    } catch {
      toast.error('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Auto-search on mount to show all candidates
  useEffect(() => { search(1); }, []);

  async function saveCandidate(candidateId: string, label = 'shortlisted') {
    setSavingId(candidateId);
    try {
      const res = await fetch('/api/recruiter/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidateId, label }),
      });
      if (res.ok) {
        setCandidates((prev) =>
          prev.map((c) => c.id === candidateId ? { ...c, savedLabel: label } : c)
        );
        toast.success('Candidate saved!');
      }
    } finally {
      setSavingId(null);
    }
  }

  function addSkill(skill: string) {
    const trimmed = skill.trim();
    if (!trimmed) return;
    if (filters.skills.map((s) => s.toLowerCase()).includes(trimmed.toLowerCase())) return;
    setFilters((f) => ({ ...f, skills: [...f.skills, trimmed] }));
    setSkillInput('');
    setShowSkillSuggestions(false);
  }

  function removeSkill(skill: string) {
    setFilters((f) => ({ ...f, skills: f.skills.filter((s) => s !== skill) }));
  }

  function resetFilters() {
    setFilters(defaultFilters);
    setSkillInput('');
  }

  const filteredSuggestions = POPULAR_SKILLS.filter(
    (s) =>
      skillInput.length > 0 &&
      s.toLowerCase().includes(skillInput.toLowerCase()) &&
      !filters.skills.map((sk) => sk.toLowerCase()).includes(s.toLowerCase())
  ).slice(0, 8);

  return (
    <div className="flex gap-0 h-full -m-4 lg:-m-6">
      <title>Find Candidates - DevInsight Recruiter</title>

      {/* ── Sidebar Filters ──────────────────────────────────────────────── */}
      <aside
        className={`flex-shrink-0 bg-card border-r border-border overflow-y-auto transition-all duration-300 ${
          sidebarOpen ? 'w-72' : 'w-0 overflow-hidden'
        }`}
      >
        <div className="p-5 min-w-72">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold flex items-center gap-2">
              <Filter className="h-4 w-4 text-primary" />
              Filters
              {activeFilterCount > 0 && (
                <Badge className="h-5 px-1.5 text-xs bg-primary text-primary-foreground">
                  {activeFilterCount}
                </Badge>
              )}
            </h2>
            {activeFilterCount > 0 && (
              <Button variant="ghost" size="sm" onClick={resetFilters} className="text-xs text-muted-foreground h-7">
                <RotateCcw className="h-3 w-3 mr-1" /> Reset
              </Button>
            )}
          </div>

          {/* ── Background ─────────────────────────────────────────────── */}
          <FilterSection title="Background">
            <FilterField label="University">
              <Input
                placeholder="MIT, Stanford, IIT..."
                value={filters.university}
                onChange={(e) => setFilters((f) => ({ ...f, university: e.target.value }))}
              />
            </FilterField>
            <FilterField label="Major / Field">
              <Input
                placeholder="Computer Science, ECE..."
                value={filters.major}
                onChange={(e) => setFilters((f) => ({ ...f, major: e.target.value }))}
              />
            </FilterField>
            <FilterField label="Graduation Year">
              <Input
                type="number"
                placeholder="2025"
                value={filters.gradYear}
                onChange={(e) => setFilters((f) => ({ ...f, gradYear: e.target.value }))}
              />
            </FilterField>
          </FilterSection>

          <Separator className="my-4" />

          {/* ── Skills ─────────────────────────────────────────────────── */}
          <FilterSection title="Skills">
            <div className="relative">
              <div className="flex gap-1.5">
                <Input
                  ref={skillInputRef}
                  placeholder="e.g. Python, React..."
                  value={skillInput}
                  onChange={(e) => { setSkillInput(e.target.value); setShowSkillSuggestions(true); }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); }
                    if (e.key === 'Escape') setShowSkillSuggestions(false);
                  }}
                  onFocus={() => setShowSkillSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSkillSuggestions(false), 150)}
                />
                <Button size="icon" variant="outline" onClick={() => addSkill(skillInput)} className="flex-shrink-0">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Autocomplete dropdown */}
              {showSkillSuggestions && filteredSuggestions.length > 0 && (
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

            {/* Selected skills */}
            {filters.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {filters.skills.map((s) => (
                  <Badge key={s} variant="secondary" className="gap-1 pr-1 text-xs">
                    {s}
                    <button onClick={() => removeSkill(s)} className="hover:text-destructive ml-0.5">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}

            {/* Popular skill chips */}
            <div className="mt-3">
              <p className="text-xs text-muted-foreground mb-2">Popular:</p>
              <div className="flex flex-wrap gap-1">
                {POPULAR_SKILLS.slice(0, 12).map((s) => {
                  const active = filters.skills.map((sk) => sk.toLowerCase()).includes(s.toLowerCase());
                  return (
                    <button
                      key={s}
                      onClick={() => active ? removeSkill(s) : addSkill(s)}
                      className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
                        active
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'border-border hover:border-primary hover:text-primary'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          </FilterSection>

          <Separator className="my-4" />

          {/* ── LeetCode ───────────────────────────────────────────────── */}
          <FilterSection title="LeetCode">
            <div className="flex gap-2">
              <FilterField label="Min Solved">
                <Input type="number" placeholder="0" value={filters.minLeetcode}
                  onChange={(e) => setFilters((f) => ({ ...f, minLeetcode: e.target.value }))} />
              </FilterField>
              <FilterField label="Max Solved">
                <Input type="number" placeholder="∞" value={filters.maxLeetcode}
                  onChange={(e) => setFilters((f) => ({ ...f, maxLeetcode: e.target.value }))} />
              </FilterField>
            </div>
            <div className="flex items-center justify-between mt-2">
              <Label className="text-xs text-muted-foreground">Must have LeetCode</Label>
              <Switch
                checked={filters.hasLeetcode}
                onCheckedChange={(v) => setFilters((f) => ({ ...f, hasLeetcode: v }))}
              />
            </div>
          </FilterSection>

          <Separator className="my-4" />

          {/* ── Codeforces ─────────────────────────────────────────────── */}
          <FilterSection title="Codeforces">
            <div className="flex gap-2">
              <FilterField label="Min Rating">
                <Input type="number" placeholder="0" value={filters.minCfRating}
                  onChange={(e) => setFilters((f) => ({ ...f, minCfRating: e.target.value }))} />
              </FilterField>
              <FilterField label="Max Rating">
                <Input type="number" placeholder="∞" value={filters.maxCfRating}
                  onChange={(e) => setFilters((f) => ({ ...f, maxCfRating: e.target.value }))} />
              </FilterField>
            </div>
            <div className="flex items-center justify-between mt-2">
              <Label className="text-xs text-muted-foreground">Must have Codeforces</Label>
              <Switch
                checked={filters.hasCodeforces}
                onCheckedChange={(v) => setFilters((f) => ({ ...f, hasCodeforces: v }))}
              />
            </div>
          </FilterSection>

          <Separator className="my-4" />

          {/* ── GitHub ─────────────────────────────────────────────────── */}
          <FilterSection title="GitHub">
            <FilterField label="Min Repos">
              <Input type="number" placeholder="0" value={filters.minGithubRepos}
                onChange={(e) => setFilters((f) => ({ ...f, minGithubRepos: e.target.value }))} />
            </FilterField>
            <FilterField label="Min Stars">
              <Input type="number" placeholder="0" value={filters.minGithubStars}
                onChange={(e) => setFilters((f) => ({ ...f, minGithubStars: e.target.value }))} />
            </FilterField>
            <div className="flex items-center justify-between mt-2">
              <Label className="text-xs text-muted-foreground">Must have GitHub</Label>
              <Switch
                checked={filters.hasGithub}
                onCheckedChange={(v) => setFilters((f) => ({ ...f, hasGithub: v }))}
              />
            </div>
          </FilterSection>

          <div className="mt-6">
            <Button className="w-full" onClick={() => search(1)} disabled={loading}>
              {loading ? 'Searching...' : 'Apply Filters'}
            </Button>
          </div>
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={activeFilterCount > 0 ? 'border-primary text-primary' : ''}
          >
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
            {activeFilterCount > 0 && (
              <Badge className="ml-2 h-5 px-1.5 text-xs bg-primary text-primary-foreground">
                {activeFilterCount}
              </Badge>
            )}
          </Button>

          {/* Search input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder="Search by name, university, major..."
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              onKeyDown={(e) => e.key === 'Enter' && search(1)}
            />
          </div>

          {/* Sort */}
          <Select value={filters.sortBy} onValueChange={(v) => setFilters((f) => ({ ...f, sortBy: v }))}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="leetcode">LeetCode Score</SelectItem>
              <SelectItem value="codeforces">CF Rating</SelectItem>
              <SelectItem value="github">GitHub Repos</SelectItem>
              <SelectItem value="name">Name A–Z</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={() => search(1)} disabled={loading}>
            <Search className="h-4 w-4 mr-2" />
            {loading ? 'Searching...' : 'Search'}
          </Button>
        </div>

        {/* Active filter chips */}
        {(filters.skills.length > 0 || filters.university || filters.major || filters.gradYear) && (
          <div className="px-4 py-2 bg-muted/30 border-b border-border flex items-center gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground">Active:</span>
            {filters.university && (
              <ActiveChip label={`University: ${filters.university}`} onRemove={() => setFilters((f) => ({ ...f, university: '' }))} />
            )}
            {filters.major && (
              <ActiveChip label={`Major: ${filters.major}`} onRemove={() => setFilters((f) => ({ ...f, major: '' }))} />
            )}
            {filters.gradYear && (
              <ActiveChip label={`Year: ${filters.gradYear}`} onRemove={() => setFilters((f) => ({ ...f, gradYear: '' }))} />
            )}
            {filters.skills.map((s) => (
              <ActiveChip key={s} label={`Skill: ${s}`} onRemove={() => removeSkill(s)} />
            ))}
          </div>
        )}

        {/* Results area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-5">
          {/* Results header */}
          {searched && !loading && (
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>
                  {total === 0
                    ? 'No candidates found'
                    : `${total} candidate${total !== 1 ? 's' : ''} found`}
                  {pages > 1 && ` · Page ${currentPage} of ${pages}`}
                </span>
              </p>
            </div>
          )}

          {/* Loading skeletons */}
          {loading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[...Array(9)].map((_, i) => (
                <Skeleton key={i} className="h-52 rounded-xl" />
              ))}
            </div>
          ) : searched && candidates.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-1">No candidates match your filters</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm">
                Try broadening your search — remove some filters or change the skill requirements.
              </p>
              <Button variant="outline" onClick={resetFilters}>
                <RotateCcw className="mr-2 h-4 w-4" /> Reset All Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {candidates.map((c) => (
                  <CandidateCard
                    key={c.id}
                    candidate={c}
                    onSave={saveCandidate}
                    saving={savingId === c.id}
                    requiredSkills={filters.skills}
                  />
                ))}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline" size="sm"
                    disabled={currentPage <= 1 || loading}
                    onClick={() => search(currentPage - 1)}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground px-2">
                    Page {currentPage} of {pages}
                  </span>
                  <Button
                    variant="outline" size="sm"
                    disabled={currentPage >= pages || loading}
                    onClick={() => search(currentPage + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Candidate Card ───────────────────────────────────────────────────────────

function CandidateCard({
  candidate: c, onSave, saving, requiredSkills,
}: {
  candidate: Candidate;
  onSave: (id: string) => void;
  saving: boolean;
  requiredSkills: string[];
}) {
  const isSaved = !!c.savedLabel;

  // Compute a simple "match score" for required skills
  const matchedSkills = requiredSkills.filter((req) =>
    c.skills.some((sk) => sk.skill.toLowerCase().includes(req.toLowerCase()))
  );
  const matchPct = requiredSkills.length > 0
    ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
    : null;

  return (
    <Card className="hover:shadow-lg transition-all duration-200 flex flex-col group">
      <CardContent className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center flex-shrink-0 text-primary font-bold text-lg">
              {c.name?.charAt(0)?.toUpperCase() || '?'}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate text-sm">{c.name}</h3>
              {(c.university || c.major) && (
                <p className="text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5">
                  <GraduationCap className="h-3 w-3 flex-shrink-0" />
                  {[c.university, c.major].filter(Boolean).join(' · ')}
                  {c.graduationYear && ` · ${c.graduationYear}`}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            {isSaved && c.savedLabel && (
              <Badge className={`text-xs capitalize border ${labelColors[c.savedLabel] || 'bg-gray-100 text-gray-700'}`}>
                {c.savedLabel}
              </Badge>
            )}
            <Button
              variant="ghost" size="icon"
              onClick={() => onSave(c.id)}
              disabled={saving}
              className="h-8 w-8"
              title={isSaved ? 'Saved' : 'Save candidate'}
            >
              {isSaved
                ? <BookmarkCheck className="h-4 w-4 text-primary" />
                : <Bookmark className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              }
            </Button>
          </div>
        </div>

        {/* Bio */}
        {c.bio && (
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">{c.bio}</p>
        )}

        {/* Skill match bar */}
        {matchPct !== null && (
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">Skill match</span>
              <span className={`text-xs font-semibold ${matchPct === 100 ? 'text-green-600' : matchPct >= 50 ? 'text-yellow-600' : 'text-red-500'}`}>
                {matchPct}%
              </span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${matchPct === 100 ? 'bg-green-500' : matchPct >= 50 ? 'bg-yellow-500' : 'bg-red-400'}`}
                style={{ width: `${matchPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Skills */}
        {c.skills.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {c.skills.slice(0, 5).map((sk) => {
              const isRequired = requiredSkills.some((r) => sk.skill.toLowerCase().includes(r.toLowerCase()));
              return (
                <Badge
                  key={sk.skill}
                  className={`text-xs border-0 ${isRequired ? 'bg-primary/15 text-primary font-semibold' : levelColors[sk.level] || 'bg-gray-100 text-gray-600'}`}
                >
                  {isRequired && <Star className="h-2.5 w-2.5 mr-0.5 fill-current" />}
                  {sk.skill}
                </Badge>
              );
            })}
            {c.skills.length > 5 && (
              <Badge variant="outline" className="text-xs">+{c.skills.length - 5}</Badge>
            )}
          </div>
        )}

        {/* Coding stats */}
        {c.stats && (
          <div className="grid grid-cols-3 gap-2 mb-3">
            {c.stats.githubRepos != null && c.stats.githubRepos > 0 && (
              <StatPill icon={GitBranch} value={c.stats.githubRepos} label="repos" color="text-gray-600" />
            )}
            {c.stats.leetcodeSolved != null && c.stats.leetcodeSolved > 0 && (
              <StatPill icon={Code2} value={c.stats.leetcodeSolved} label="LC" color="text-orange-500" />
            )}
            {c.stats.codeforcesRating != null && c.stats.codeforcesRating > 0 && (
              <StatPill icon={TrendingUp} value={c.stats.codeforcesRating} label="CF" color="text-blue-500" />
            )}
          </div>
        )}

        {/* Platform badges */}
        <div className="flex items-center gap-1 mt-auto pt-2 border-t border-border">
          <div className="flex gap-1 flex-1">
            {c.githubUsername && <Badge variant="outline" className="text-xs">GitHub</Badge>}
            {c.leetcodeUsername && <Badge variant="outline" className="text-xs">LeetCode</Badge>}
            {c.codeforcesUsername && <Badge variant="outline" className="text-xs">CF</Badge>}
          </div>
          <Button variant="ghost" size="sm" asChild className="h-7 text-xs">
            <Link to={`/recruiter/candidate/${c.id}`}>
              View <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Helper Components ────────────────────────────────────────────────────────

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button
        className="flex items-center justify-between w-full mb-3 group"
        onClick={() => setOpen(!open)}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
          {title}
        </span>
        {open
          ? <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
          : <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        }
      </button>
      {open && <div className="space-y-2">{children}</div>}
    </div>
  );
}

function FilterField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function ActiveChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <Badge variant="secondary" className="gap-1 pr-1 text-xs">
      {label}
      <button onClick={onRemove} className="hover:text-destructive ml-0.5">
        <X className="h-3 w-3" />
      </button>
    </Badge>
  );
}

function StatPill({ icon: Icon, value, label, color }: {
  icon: React.ElementType; value: number; label: string; color: string;
}) {
  return (
    <div className="flex flex-col items-center bg-muted/50 rounded-lg py-1.5 px-2">
      <Icon className={`h-3 w-3 ${color} mb-0.5`} />
      <span className="text-xs font-semibold">{value}</span>
      <span className="text-xs text-muted-foreground leading-none">{label}</span>
    </div>
  );
}
