import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Search, SlidersHorizontal, BookmarkCheck, Star, GitBranch,
  Code2, TrendingUp, GraduationCap, Users, Zap, Filter,
  CheckCircle2, ArrowRight, ChevronRight, Building2, Target,
  BarChart3, Clock, Shield, Sparkles, X, Plus,
} from 'lucide-react';

// ─── Static mock data ─────────────────────────────────────────────────────────

const MOCK_CANDIDATES = [
  {
    id: '1', name: 'Arjun Mehta', university: 'IIT Bombay', major: 'Computer Science',
    gradYear: 2025, bio: 'Competitive programmer & full-stack dev. Codeforces Expert.',
    skills: [
      { skill: 'C++', level: 'expert' }, { skill: 'React', level: 'advanced' },
      { skill: 'Python', level: 'advanced' }, { skill: 'System Design', level: 'intermediate' },
    ],
    stats: { githubRepos: 42, leetcodeSolved: 680, codeforcesRating: 1847 },
    savedLabel: null,
  },
  {
    id: '2', name: 'Priya Sharma', university: 'NIT Trichy', major: 'ECE',
    gradYear: 2025, bio: 'ML enthusiast with strong DSA. Published 2 research papers.',
    skills: [
      { skill: 'Python', level: 'expert' }, { skill: 'Machine Learning', level: 'advanced' },
      { skill: 'TensorFlow', level: 'advanced' }, { skill: 'SQL', level: 'intermediate' },
    ],
    stats: { githubRepos: 28, leetcodeSolved: 420, codeforcesRating: 1520 },
    savedLabel: 'shortlisted',
  },
  {
    id: '3', name: 'Rohan Verma', university: 'BITS Pilani', major: 'CS + Finance',
    gradYear: 2026, bio: 'Backend-focused dev. Built 3 production apps used by 10k+ users.',
    skills: [
      { skill: 'Node.js', level: 'expert' }, { skill: 'TypeScript', level: 'advanced' },
      { skill: 'PostgreSQL', level: 'advanced' }, { skill: 'Docker', level: 'intermediate' },
    ],
    stats: { githubRepos: 61, leetcodeSolved: 310, codeforcesRating: 1200 },
    savedLabel: null,
  },
  {
    id: '4', name: 'Sneha Iyer', university: 'IIT Delhi', major: 'Mathematics & Computing',
    gradYear: 2025, bio: 'Algorithms researcher. ICPC Asia Regionals finalist.',
    skills: [
      { skill: 'C++', level: 'expert' }, { skill: 'Algorithms', level: 'expert' },
      { skill: 'Java', level: 'advanced' }, { skill: 'Python', level: 'intermediate' },
    ],
    stats: { githubRepos: 19, leetcodeSolved: 890, codeforcesRating: 2100 },
    savedLabel: 'interviewing',
  },
  {
    id: '5', name: 'Karan Patel', university: 'IIIT Hyderabad', major: 'CSE',
    gradYear: 2026, bio: 'Open source contributor. 400+ GitHub stars across projects.',
    skills: [
      { skill: 'React', level: 'expert' }, { skill: 'Go', level: 'advanced' },
      { skill: 'Kubernetes', level: 'intermediate' }, { skill: 'AWS', level: 'intermediate' },
    ],
    stats: { githubRepos: 87, leetcodeSolved: 240, codeforcesRating: 0 },
    savedLabel: null,
  },
  {
    id: '6', name: 'Ananya Singh', university: 'VIT Vellore', major: 'IT',
    gradYear: 2025, bio: 'Android dev & competitive programmer. Google Summer of Code 2024.',
    skills: [
      { skill: 'Kotlin', level: 'expert' }, { skill: 'Java', level: 'advanced' },
      { skill: 'Python', level: 'intermediate' }, { skill: 'Firebase', level: 'advanced' },
    ],
    stats: { githubRepos: 34, leetcodeSolved: 510, codeforcesRating: 1650 },
    savedLabel: null,
  },
];

const POPULAR_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Go',
  'React', 'Node.js', 'Machine Learning', 'SQL', 'Docker', 'AWS',
  'Data Structures', 'Algorithms', 'System Design',
];

const levelColors: Record<string, string> = {
  beginner: 'bg-gray-100 text-gray-600',
  intermediate: 'bg-blue-100 text-blue-700',
  advanced: 'bg-purple-100 text-purple-700',
  expert: 'bg-orange-100 text-orange-700',
};

const labelColors: Record<string, string> = {
  shortlisted: 'bg-blue-100 text-blue-700 border-blue-200',
  interviewing: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  offered: 'bg-green-100 text-green-700 border-green-200',
  rejected: 'bg-red-100 text-red-700 border-red-200',
};

const FEATURES = [
  {
    icon: Filter,
    title: '14 Smart Filters',
    desc: 'Narrow down by skills, university, graduation year, LeetCode score, Codeforces rating, GitHub activity, and more — all at once.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Target,
    title: 'Skill-Match Scoring',
    desc: 'Set required skills and instantly see a match percentage on every candidate card. Candidates missing even one required skill are filtered out.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: BookmarkCheck,
    title: 'Pipeline Management',
    desc: 'Save candidates into stages — Shortlisted, Interviewing, Offered, or Rejected — and track your entire hiring funnel in one place.',
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    icon: Star,
    title: 'Private Evaluations',
    desc: 'Leave star ratings and private notes on any candidate. Your evaluations are visible only to you, never to the student.',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
  },
  {
    icon: BarChart3,
    title: 'Verified Coding Stats',
    desc: 'Students self-report GitHub repos, LeetCode problems solved, and Codeforces ratings. Filter by minimum thresholds to find top performers.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    icon: Clock,
    title: 'Sort & Prioritize',
    desc: 'Sort by LeetCode score, Codeforces rating, GitHub activity, name, or most recently joined. Find the best fit in seconds.',
    color: 'text-teal-500',
    bg: 'bg-teal-50',
  },
];

const STATS = [
  { value: '2,400+', label: 'Student profiles' },
  { value: '14', label: 'Filter parameters' },
  { value: '4', label: 'Pipeline stages' },
  { value: '< 30s', label: 'Avg. time to shortlist' },
];

const TESTIMONIALS = [
  {
    quote: "We found our entire intern batch through DevInsight. The skill-match filter alone saved us 10+ hours of resume screening.",
    name: 'Rahul Kapoor',
    role: 'Engineering Manager, Razorpay',
    initials: 'RK',
  },
  {
    quote: "The Codeforces rating filter is a game-changer. We only want candidates above 1600 and DevInsight surfaces them instantly.",
    name: 'Divya Nair',
    role: 'Tech Recruiter, Atlassian',
    initials: 'DN',
  },
  {
    quote: "Pipeline management keeps our team aligned. Everyone sees the same candidate stages without messy spreadsheets.",
    name: 'Siddharth Rao',
    role: 'Head of Talent, Zepto',
    initials: 'SR',
  },
];

// ─── Interactive Demo Component ───────────────────────────────────────────────

function InteractiveDemo() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Python', 'Machine Learning']);
  const [minLeetcode, setMinLeetcode] = useState('300');
  const [minCfRating, setMinCfRating] = useState('');
  const [gradYear, setGradYear] = useState('2025');
  const [skillInput, setSkillInput] = useState('');
  const [savedIds, setSavedIds] = useState<Record<string, string>>({ '2': 'shortlisted', '4': 'interviewing' });

  function addSkill(s: string) {
    if (!selectedSkills.includes(s)) setSelectedSkills((prev) => [...prev, s]);
    setSkillInput('');
  }
  function removeSkill(s: string) {
    setSelectedSkills((prev) => prev.filter((x) => x !== s));
  }
  function toggleSave(id: string) {
    setSavedIds((prev) => {
      if (prev[id]) { const n = { ...prev }; delete n[id]; return n; }
      return { ...prev, [id]: 'shortlisted' };
    });
  }

  // Filter candidates
  const filtered = MOCK_CANDIDATES.filter((c) => {
    if (selectedSkills.length > 0) {
      const cSkills = c.skills.map((s) => s.skill.toLowerCase());
      if (!selectedSkills.every((r) => cSkills.some((s) => s.includes(r.toLowerCase())))) return false;
    }
    if (minLeetcode && c.stats.leetcodeSolved < parseInt(minLeetcode)) return false;
    if (minCfRating && c.stats.codeforcesRating < parseInt(minCfRating)) return false;
    if (gradYear && c.gradYear !== parseInt(gradYear)) return false;
    return true;
  });

  const matchPct = (c: typeof MOCK_CANDIDATES[0]) => {
    if (selectedSkills.length === 0) return null;
    const cSkills = c.skills.map((s) => s.skill.toLowerCase());
    const matched = selectedSkills.filter((r) => cSkills.some((s) => s.includes(r.toLowerCase())));
    return Math.round((matched.length / selectedSkills.length) * 100);
  };

  return (
    <div className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
      {/* Browser chrome */}
      <div className="bg-muted/60 border-b border-border px-4 py-3 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-4 bg-background rounded-md px-3 py-1 text-xs text-muted-foreground border border-border">
          devinsight.app/recruiter/search
        </div>
      </div>

      <div className="flex h-[520px]">
        {/* Sidebar */}
        <div className="w-56 border-r border-border bg-card p-4 overflow-y-auto flex-shrink-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </p>

          {/* Skills */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2">Required Skills</p>
            <div className="flex gap-1 mb-2">
              <input
                className="flex-1 text-xs border border-border rounded px-2 py-1 bg-background outline-none focus:border-primary"
                placeholder="Add skill..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && skillInput && addSkill(skillInput)}
              />
              <button
                onClick={() => skillInput && addSkill(skillInput)}
                className="px-2 py-1 rounded border border-border hover:border-primary text-muted-foreground hover:text-primary transition-colors"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {selectedSkills.map((s) => (
                <span key={s} className="flex items-center gap-0.5 text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5">
                  {s}
                  <button onClick={() => removeSkill(s)}><X className="h-2.5 w-2.5" /></button>
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-1">
              {POPULAR_SKILLS.filter((s) => !selectedSkills.includes(s)).slice(0, 6).map((s) => (
                <button
                  key={s}
                  onClick={() => addSkill(s)}
                  className="text-xs px-1.5 py-0.5 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <Separator className="my-3" />

          {/* LeetCode */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2">Min LeetCode Solved</p>
            <input
              type="number"
              className="w-full text-xs border border-border rounded px-2 py-1 bg-background outline-none focus:border-primary"
              placeholder="e.g. 300"
              value={minLeetcode}
              onChange={(e) => setMinLeetcode(e.target.value)}
            />
          </div>

          <Separator className="my-3" />

          {/* Codeforces */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2">Min CF Rating</p>
            <input
              type="number"
              className="w-full text-xs border border-border rounded px-2 py-1 bg-background outline-none focus:border-primary"
              placeholder="e.g. 1400"
              value={minCfRating}
              onChange={(e) => setMinCfRating(e.target.value)}
            />
          </div>

          <Separator className="my-3" />

          {/* Grad Year */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2">Graduation Year</p>
            <div className="flex gap-1">
              {['2025', '2026', '2027'].map((y) => (
                <button
                  key={y}
                  onClick={() => setGradYear(gradYear === y ? '' : y)}
                  className={`flex-1 text-xs py-1 rounded border transition-colors ${
                    gradYear === y
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 bg-muted/20">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              <span className="font-semibold text-foreground">{filtered.length}</span> candidates match
            </p>
            <Badge variant="outline" className="text-xs gap-1">
              <Sparkles className="h-3 w-3 text-primary" />
              Live preview
            </Badge>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center">
              <Search className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">No candidates match these filters</p>
              <button
                onClick={() => { setSelectedSkills([]); setMinLeetcode(''); setMinCfRating(''); setGradYear(''); }}
                className="text-xs text-primary mt-2 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-3 grid-cols-1 xl:grid-cols-2">
              {filtered.map((c) => {
                const pct = matchPct(c);
                const saved = savedIds[c.id];
                return (
                  <div key={c.id} className="bg-card rounded-xl border border-border p-3 hover:shadow-md transition-all">
                    <div className="flex items-start gap-2 mb-2">
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                        {c.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{c.name}</p>
                        <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                          <GraduationCap className="h-3 w-3 flex-shrink-0" />
                          {c.university} · {c.gradYear}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {saved && (
                          <span className={`text-xs px-1.5 py-0.5 rounded border capitalize ${labelColors[saved]}`}>
                            {saved}
                          </span>
                        )}
                        <button
                          onClick={() => toggleSave(c.id)}
                          className="p-1 rounded hover:bg-muted transition-colors"
                        >
                          {saved
                            ? <BookmarkCheck className="h-4 w-4 text-primary" />
                            : <BookmarkCheck className="h-4 w-4 text-muted-foreground" />
                          }
                        </button>
                      </div>
                    </div>

                    {/* Skill match bar */}
                    {pct !== null && (
                      <div className="mb-2">
                        <div className="flex justify-between mb-0.5">
                          <span className="text-xs text-muted-foreground">Skill match</span>
                          <span className={`text-xs font-semibold ${pct === 100 ? 'text-green-600' : pct >= 50 ? 'text-yellow-600' : 'text-red-500'}`}>
                            {pct}%
                          </span>
                        </div>
                        <div className="h-1 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pct === 100 ? 'bg-green-500' : pct >= 50 ? 'bg-yellow-500' : 'bg-red-400'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1 mb-2">
                      {c.skills.slice(0, 3).map((sk) => {
                        const isReq = selectedSkills.some((r) => sk.skill.toLowerCase().includes(r.toLowerCase()));
                        return (
                          <span
                            key={sk.skill}
                            className={`text-xs px-1.5 py-0.5 rounded-full ${isReq ? 'bg-primary/15 text-primary font-semibold' : levelColors[sk.level]}`}
                          >
                            {isReq && '★ '}{sk.skill}
                          </span>
                        );
                      })}
                    </div>

                    {/* Stats */}
                    <div className="flex gap-2">
                      {c.stats.githubRepos > 0 && (
                        <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                          <GitBranch className="h-3 w-3" />{c.stats.githubRepos}
                        </span>
                      )}
                      {c.stats.leetcodeSolved > 0 && (
                        <span className="flex items-center gap-0.5 text-xs text-orange-500">
                          <Code2 className="h-3 w-3" />{c.stats.leetcodeSolved}
                        </span>
                      )}
                      {c.stats.codeforcesRating > 0 && (
                        <span className="flex items-center gap-0.5 text-xs text-blue-500">
                          <TrendingUp className="h-3 w-3" />{c.stats.codeforcesRating}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ForRecruitersPage() {
  return (
    <>
      <title>For Recruiters - DevInsight</title>
      <meta name="description" content="Find top CS/Engineering students with DevInsight's powerful recruiter tools — filter by skills, coding stats, university, and more." />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-background pt-20 pb-16">
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-5 gap-1.5 px-3 py-1 text-sm bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Building2 className="h-3.5 w-3.5" /> For Recruiters & Hiring Teams
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Find the right engineers,{' '}
              <span className="text-primary">not just the right resumes</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              DevInsight gives you a live database of CS/Engineering students with verified coding stats,
              skill tags, and project portfolios — filterable in seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="text-base px-8 h-12">
                <Link to="/signup">
                  Start Hiring Free <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 h-12">
                <a href="#demo">
                  See Live Demo <ChevronRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto"
          >
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Interactive Demo ──────────────────────────────────────────────── */}
      <section id="demo" className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" /> Interactive Demo
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Try the filters yourself</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Add required skills, set minimum LeetCode score, pick a graduation year — watch the candidate list update live.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <InteractiveDemo />
          </motion.div>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Sample data for illustration. Real profiles are submitted by students.
          </p>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Zap className="h-3.5 w-3.5 mr-1.5" /> Recruiter Toolkit
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything you need to hire faster</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Purpose-built tools for technical recruiting — no generic HR software, no noise.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-200 border-border">
                  <CardContent className="p-6">
                    <div className={`h-11 w-11 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                      <f.icon className={`h-5 w-5 ${f.color}`} />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">From signup to shortlist in minutes</h2>
          </motion.div>

          <div className="relative">
            {/* Connector line */}
            <div className="absolute left-8 top-10 bottom-10 w-px bg-border hidden sm:block" />

            <div className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Create your recruiter account',
                  desc: 'Sign up free. No credit card required. Your account is separate from student profiles.',
                  icon: Shield,
                },
                {
                  step: '02',
                  title: 'Set your filters',
                  desc: 'Choose required skills, minimum coding stats, graduation year, and university. Combine as many filters as you need.',
                  icon: SlidersHorizontal,
                },
                {
                  step: '03',
                  title: 'Browse matched candidates',
                  desc: 'See a live grid of students who match your criteria, with skill-match scores and coding stats front and center.',
                  icon: Search,
                },
                {
                  step: '04',
                  title: 'Save & evaluate',
                  desc: 'Bookmark candidates into your pipeline, leave private notes and star ratings, and move them through stages.',
                  icon: BookmarkCheck,
                },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="relative flex-shrink-0">
                    <div className="h-16 w-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                      <item.icon className="h-7 w-7" />
                    </div>
                    <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border-2 border-primary text-primary text-xs font-bold flex items-center justify-center">
                      {item.step}
                    </span>
                  </div>
                  <div className="pt-3">
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter Showcase ───────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Filter className="h-3.5 w-3.5 mr-1.5" /> Filter Parameters
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">14 ways to find exactly who you need</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Combine any of these filters to build a precise candidate profile.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { category: 'Background', color: 'border-blue-200 bg-blue-50/50', items: ['University / College', 'Major / Field of Study', 'Graduation Year'] },
              { category: 'Skills', color: 'border-purple-200 bg-purple-50/50', items: ['Required Skills (ALL must match)', 'Skill proficiency levels', 'Popular skill quick-add'] },
              { category: 'LeetCode', color: 'border-orange-200 bg-orange-50/50', items: ['Minimum problems solved', 'Maximum problems solved', 'Must have LeetCode profile'] },
              { category: 'Codeforces', color: 'border-blue-200 bg-blue-50/50', items: ['Minimum CF rating', 'Maximum CF rating', 'Must have CF profile'] },
              { category: 'GitHub', color: 'border-gray-200 bg-gray-50/50', items: ['Minimum repositories', 'Minimum total stars', 'Must have GitHub profile'] },
              { category: 'Sort & Search', color: 'border-green-200 bg-green-50/50', items: ['Full-text search (name, bio)', 'Sort by any stat', 'Paginated results'] },
            ].map((group, i) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className={`rounded-xl border p-5 ${group.color}`}
              >
                <h3 className="font-semibold mb-3">{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Trusted by hiring teams</h2>
            <p className="text-muted-foreground text-lg">What recruiters say about DevInsight</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex mb-3">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
                      "{t.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/20 text-primary font-bold text-sm flex items-center justify-center flex-shrink-0">
                        {t.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to find your next great hire?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
              Join hundreds of companies already using DevInsight to discover top CS talent before anyone else does.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="text-base px-8 h-12">
                <Link to="/signup">
                  Create Recruiter Account <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 h-12 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/login">
                  Sign In
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
