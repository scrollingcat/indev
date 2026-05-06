import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Code2, GitBranch, TrendingUp, Users, Search, Filter,
  BarChart3, CheckCircle2, Sparkles, ChevronRight, Star,
  GraduationCap, Zap, SlidersHorizontal, Layers, ArrowRight,
  Building2, Clock, Target, X, Plus,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

// ─── Mock candidates for interactive demo ────────────────────────────────────

const ALL_CANDIDATES = [
  {
    name: 'Arjun Mehta', university: 'IIT Bombay', grad: 2025,
    skills: ['React', 'Node.js', 'TypeScript', 'Docker'],
    leetcode: 820, cf: 1920, github: 58, match: 98,
    badge: 'Top Match',
  },
  {
    name: 'Priya Sharma', university: 'NIT Trichy', grad: 2025,
    skills: ['Python', 'ML', 'TensorFlow', 'React'],
    leetcode: 640, cf: 1540, github: 34, match: 91,
    badge: 'Rising Star',
  },
  {
    name: 'Karan Patel', university: 'BITS Pilani', grad: 2026,
    skills: ['C++', 'React', 'System Design', 'Docker'],
    leetcode: 710, cf: 1780, github: 42, match: 87,
    badge: null,
  },
  {
    name: 'Sneha Iyer', university: 'IIT Delhi', grad: 2025,
    skills: ['TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    leetcode: 590, cf: 1320, github: 27, match: 82,
    badge: null,
  },
  {
    name: 'Rohan Das', university: 'IIT Madras', grad: 2026,
    skills: ['Go', 'Docker', 'Kubernetes', 'C++'],
    leetcode: 760, cf: 2050, github: 61, match: 95,
    badge: 'CF Expert',
  },
  {
    name: 'Ananya Singh', university: 'IIIT Hyderabad', grad: 2025,
    skills: ['ML', 'Python', 'PyTorch', 'Node.js'],
    leetcode: 480, cf: 1180, github: 19, match: 74,
    badge: null,
  },
];

function InteractiveDemo() {
  const [requiredSkills, setRequiredSkills] = useState<string[]>(['React', 'Node.js']);
  const [minLeetcode, setMinLeetcode] = useState(500);
  const [minCF, setMinCF] = useState(1200);
  const [gradYear, setGradYear] = useState<number | null>(null);
  const [skillInput, setSkillInput] = useState('');

  const filtered = ALL_CANDIDATES.filter((c) => {
    const skillsOk = requiredSkills.every((s) => c.skills.includes(s));
    const lcOk = c.leetcode >= minLeetcode;
    const cfOk = c.cf >= minCF;
    const gradOk = gradYear === null || c.grad === gradYear;
    return skillsOk && lcOk && cfOk && gradOk;
  });

  const addSkill = (skill: string) => {
    const s = skill.trim();
    if (s && !requiredSkills.includes(s)) setRequiredSkills([...requiredSkills, s]);
    setSkillInput('');
  };

  const SKILL_CHIPS = ['TypeScript', 'Python', 'C++', 'Docker', 'ML', 'Go'];

  return (
    <div className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
      {/* Browser bar */}
      <div className="bg-muted/60 border-b border-border px-4 py-3 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-4 bg-background rounded-md px-3 py-1 text-xs text-muted-foreground border border-border">
          devinsight.app/recruiter/search
        </div>
        <Badge className="text-xs bg-green-100 text-green-700 border-green-200 hover:bg-green-100">
          Live Demo
        </Badge>
      </div>

      <div className="flex h-[420px]">
        {/* Sidebar filters */}
        <div className="w-52 border-r border-border bg-muted/20 p-4 flex flex-col gap-4 overflow-y-auto flex-shrink-0">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Filters</p>

          {/* Required Skills */}
          <div>
            <p className="text-xs font-medium mb-2">Required Skills</p>
            <div className="flex flex-wrap gap-1 mb-2">
              {requiredSkills.map((s) => (
                <span key={s} className="flex items-center gap-0.5 text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
                  {s}
                  <button onClick={() => setRequiredSkills(requiredSkills.filter((x) => x !== s))}>
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-1">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addSkill(skillInput)}
                placeholder="Add skill…"
                className="flex-1 text-xs border border-border rounded px-2 py-1 bg-background focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button onClick={() => addSkill(skillInput)} className="p-1 bg-primary text-primary-foreground rounded">
                <Plus className="h-3 w-3" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {SKILL_CHIPS.filter((s) => !requiredSkills.includes(s)).map((s) => (
                <button
                  key={s}
                  onClick={() => setRequiredSkills([...requiredSkills, s])}
                  className="text-xs bg-muted hover:bg-primary/10 hover:text-primary px-1.5 py-0.5 rounded-full transition-colors"
                >
                  + {s}
                </button>
              ))}
            </div>
          </div>

          {/* Min LeetCode */}
          <div>
            <p className="text-xs font-medium mb-1">Min LeetCode</p>
            <input
              type="range" min={0} max={900} step={50}
              value={minLeetcode}
              onChange={(e) => setMinLeetcode(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-xs text-muted-foreground text-right">{minLeetcode}+</p>
          </div>

          {/* Min Codeforces */}
          <div>
            <p className="text-xs font-medium mb-1">Min Codeforces</p>
            <input
              type="range" min={0} max={2400} step={100}
              value={minCF}
              onChange={(e) => setMinCF(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-xs text-muted-foreground text-right">{minCF}+</p>
          </div>

          {/* Grad Year */}
          <div>
            <p className="text-xs font-medium mb-1">Grad Year</p>
            <div className="flex gap-1">
              {[null, 2025, 2026].map((y) => (
                <button
                  key={String(y)}
                  onClick={() => setGradYear(y)}
                  className={`flex-1 text-xs py-1 rounded border transition-colors ${
                    gradYear === y
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {y ?? 'All'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold">
              {filtered.length} candidate{filtered.length !== 1 ? 's' : ''} found
            </p>
            <Badge variant="outline" className="text-xs gap-1">
              <Filter className="h-3 w-3" /> {requiredSkills.length} skill filter{requiredSkills.length !== 1 ? 's' : ''}
            </Badge>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
              <Search className="h-8 w-8 mb-2 opacity-30" />
              <p className="text-sm">No candidates match these filters</p>
              <button
                onClick={() => { setRequiredSkills([]); setMinLeetcode(0); setMinCF(0); setGradYear(null); }}
                className="text-xs text-primary mt-2 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.sort((a, b) => b.match - a.match).map((c) => (
                <div key={c.name} className="border border-border rounded-xl p-3 bg-background hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/30 to-primary/60 flex items-center justify-center text-primary font-bold text-xs flex-shrink-0">
                        {c.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold leading-tight">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.university} · {c.grad}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {c.badge && (
                        <Badge className="text-xs bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">{c.badge}</Badge>
                      )}
                      <span className="text-xs font-bold text-green-600">{c.match}%</span>
                    </div>
                  </div>

                  {/* Skill match bar */}
                  <div className="mb-2">
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${c.match}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-0.5"><Code2 className="h-3 w-3" />{c.leetcode}</span>
                      <span className="flex items-center gap-0.5"><TrendingUp className="h-3 w-3" />{c.cf}</span>
                      <span className="flex items-center gap-0.5"><GitBranch className="h-3 w-3" />{c.github}</span>
                    </div>
                    <div className="flex gap-1 flex-wrap justify-end">
                      {c.skills.slice(0, 3).map((s) => (
                        <span key={s} className={`text-xs px-1.5 py-0.5 rounded-full ${requiredSkills.includes(s) ? 'bg-green-100 text-green-700' : 'bg-muted text-muted-foreground'}`}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Animated counter ─────────────────────────────────────────────────────────

function AnimatedStat({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
          const steps = 60;
          const increment = end / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) { setCount(end); clearInterval(timer); }
            else setCount(Math.floor(current));
          }, 2000 / steps);
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );
    const el = document.getElementById(`stat-${label}`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [end, label, hasAnimated]);

  return (
    <motion.div
      id={`stat-${label}`}
      initial={{ opacity: 0, y: 20 } as const}
      whileInView={{ opacity: 1, y: 0 } as const}
      viewport={{ once: true } as const}
      transition={{ duration: 0.4, ease: 'easeOut' as const } as const}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{count}{suffix}</div>
      <div className="text-muted-foreground text-sm">{label}</div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <title>DevInsight — Find Top CS Talent, Faster</title>
      <meta
        name="description"
        content="DevInsight helps recruiters filter, evaluate, and hire top CS students using real coding stats, skills, and verified achievements — not just resumes."
      />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-background pt-16 pb-12">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 20 } as const}
              animate={{ opacity: 1, y: 0 } as const}
              transition={{ duration: 0.5, ease: 'easeOut' as const } as const}
            >
              <Badge className="mb-5 gap-1.5 px-3 py-1 text-sm bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                <Sparkles className="h-3.5 w-3.5" /> The smarter way to hire CS talent
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
                Stop reading resumes.{' '}
                <span className="text-primary">Start filtering talent.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                DevInsight gives recruiters 14 precision filters — skills, LeetCode scores, Codeforces
                ratings, GitHub activity, graduation year, and more — to find the exact candidate you
                need in under 30 seconds.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="text-base px-8 h-12">
                  <Link to="/signup?role=recruiter">
                    Start Finding Talent <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-base px-8 h-12">
                  <Link to="/for-recruiters">
                    See All Features <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-5 mt-8 text-sm text-muted-foreground">
                {[
                  '14 filter parameters',
                  '4 pipeline stages',
                  'Private evaluations',
                  'Free to start',
                ].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" /> {t}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right: Interactive Demo */}
            <motion.div
              initial={{ opacity: 0, x: 30 } as const}
              animate={{ opacity: 1, x: 0 } as const}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' as const } as const}
            >
              <InteractiveDemo />
              <p className="text-center text-xs text-muted-foreground mt-3">
                Fully interactive — try adjusting the filters above
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedStat end={2400} suffix="+" label="Student profiles" />
          <AnimatedStat end={14} suffix="" label="Filter parameters" />
          <AnimatedStat end={180} suffix="+" label="Companies hiring" />
          <AnimatedStat end={30} suffix="s" label="Avg. time to shortlist" />
        </div>
      </section>

      {/* ── Problem vs Solution ───────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 } as const}
            whileInView={{ opacity: 1, y: 0 } as const}
            viewport={{ once: true } as const}
            transition={{ duration: 0.5, ease: 'easeOut' as const } as const}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Target className="h-3.5 w-3.5 mr-1.5" /> The Problem
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Traditional hiring is broken for tech roles
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Resumes hide the signal. DevInsight surfaces it.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Old way */}
            <motion.div
              initial={{ opacity: 0, x: -20 } as const}
              whileInView={{ opacity: 1, x: 0 } as const}
              viewport={{ once: true } as const}
              transition={{ duration: 0.4, ease: 'easeOut' as const } as const}
            >
              <Card className="h-full border-destructive/20 bg-destructive/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="h-8 w-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <X className="h-4 w-4 text-destructive" />
                    </div>
                    <h3 className="font-bold text-lg">The old way</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      'Sift through 200+ identical-looking resumes',
                      'Guess if "proficient in React" means 10 projects or 1 tutorial',
                      'No way to compare LeetCode or competitive programming ability',
                      'Schedule interviews just to discover basic skill gaps',
                      'Lose track of candidates across spreadsheets and emails',
                      'Bias toward brand-name colleges, missing hidden gems',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <X className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" /> {t}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* New way */}
            <motion.div
              initial={{ opacity: 0, x: 20 } as const}
              whileInView={{ opacity: 1, x: 0 } as const}
              viewport={{ once: true } as const}
              transition={{ duration: 0.4, ease: 'easeOut' as const } as const}
            >
              <Card className="h-full border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Zap className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg">The DevInsight way</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      'Set 14 filters and see only matching candidates instantly',
                      'See exact LeetCode count, Codeforces rating, GitHub repos',
                      'Skill tags with proficiency levels — Beginner to Expert',
                      'Evaluate candidates before the first interview',
                      'Pipeline stages: Shortlisted → Interviewing → Offered',
                      'Filter by graduation year, university, and coding platform presence',
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" /> {t}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 14 Filters showcase ───────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 } as const}
            whileInView={{ opacity: 1, y: 0 } as const}
            viewport={{ once: true } as const}
            transition={{ duration: 0.5, ease: 'easeOut' as const } as const}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <SlidersHorizontal className="h-3.5 w-3.5 mr-1.5" /> 14 Filter Parameters
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Every dimension of a developer, filterable
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              No other platform lets you filter CS candidates this precisely.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Code2, label: 'Skills (ALL must match)',
                desc: 'Require specific skills — every candidate shown has all of them.',
                color: 'text-blue-500', bg: 'bg-blue-50',
              },
              {
                icon: TrendingUp, label: 'Min Codeforces Rating',
                desc: 'Filter by competitive programming ability with a minimum CF rating.',
                color: 'text-orange-500', bg: 'bg-orange-50',
              },
              {
                icon: BarChart3, label: 'Min/Max LeetCode Solved',
                desc: 'Set a floor and ceiling on DSA problem-solving volume.',
                color: 'text-yellow-500', bg: 'bg-yellow-50',
              },
              {
                icon: GitBranch, label: 'Min GitHub Repos & Stars',
                desc: 'Gauge open-source activity and project output directly.',
                color: 'text-green-500', bg: 'bg-green-50',
              },
              {
                icon: GraduationCap, label: 'Graduation Year',
                desc: 'Target interns (2026) or new grads (2025) with one click.',
                color: 'text-purple-500', bg: 'bg-purple-50',
              },
              {
                icon: Layers, label: 'Platform Presence Toggles',
                desc: 'Filter to only candidates who have GitHub, LeetCode, or CF accounts.',
                color: 'text-teal-500', bg: 'bg-teal-50',
              },
            ].map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 20 } as const}
                whileInView={{ opacity: 1, y: 0 } as const}
                viewport={{ once: true } as const}
                transition={{ duration: 0.4, delay: i * 0.07, ease: 'easeOut' as const } as const}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-5">
                    <div className={`h-10 w-10 rounded-xl ${f.bg} flex items-center justify-center mb-3`}>
                      <f.icon className={`h-5 w-5 ${f.color}`} />
                    </div>
                    <h3 className="font-semibold mb-1">{f.label}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" asChild>
              <Link to="/for-recruiters">
                See all 14 filters <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Pipeline & Evaluation ─────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 } as const}
              whileInView={{ opacity: 1, x: 0 } as const}
              viewport={{ once: true } as const}
              transition={{ duration: 0.5, ease: 'easeOut' as const } as const}
            >
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                <Filter className="h-3.5 w-3.5 mr-1.5" /> Pipeline Management
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-5">
                Manage every candidate from search to offer
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Save candidates into a 4-stage pipeline, leave private star ratings and notes,
                and track your entire hiring funnel — all without leaving DevInsight.
              </p>

              <div className="space-y-4">
                {[
                  { stage: 'Shortlisted', color: 'bg-blue-500', desc: 'Candidates worth a closer look' },
                  { stage: 'Interviewing', color: 'bg-yellow-500', desc: 'Active interview process' },
                  { stage: 'Offered', color: 'bg-green-500', desc: 'Offer extended' },
                  { stage: 'Rejected', color: 'bg-red-400', desc: 'Not a fit this time' },
                ].map((s, i) => (
                  <motion.div
                    key={s.stage}
                    initial={{ opacity: 0, x: -10 } as const}
                    whileInView={{ opacity: 1, x: 0 } as const}
                    viewport={{ once: true } as const}
                    transition={{ duration: 0.3, delay: i * 0.08, ease: 'easeOut' as const } as const}
                    className="flex items-center gap-4"
                  >
                    <div className={`h-3 w-3 rounded-full ${s.color} flex-shrink-0`} />
                    <div>
                      <span className="font-semibold text-sm">{s.stage}</span>
                      <span className="text-muted-foreground text-sm ml-2">— {s.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>Private star ratings</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Timestamped notes</span>
                </div>
              </div>
            </motion.div>

            {/* Pipeline card mockup */}
            <motion.div
              initial={{ opacity: 0, x: 20 } as const}
              whileInView={{ opacity: 1, x: 0 } as const}
              viewport={{ once: true } as const}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const } as const}
            >
              <Card className="shadow-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold">Saved Candidates</h3>
                    <Badge variant="outline" className="text-xs">4 stages</Badge>
                  </div>
                  {[
                    { name: 'Arjun Mehta', stage: 'Shortlisted', stars: 5, color: 'bg-blue-100 text-blue-700' },
                    { name: 'Rohan Das', stage: 'Interviewing', stars: 4, color: 'bg-yellow-100 text-yellow-700' },
                    { name: 'Priya Sharma', stage: 'Offered', stars: 5, color: 'bg-green-100 text-green-700' },
                    { name: 'Karan Patel', stage: 'Shortlisted', stars: 3, color: 'bg-blue-100 text-blue-700' },
                  ].map((c) => (
                    <div key={c.name} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/20 text-primary font-bold text-xs flex items-center justify-center">
                          {c.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{c.name}</p>
                          <span className={`text-xs px-1.5 py-0.5 rounded-full ${c.color}`}>{c.stage}</span>
                        </div>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < c.stars ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`} />
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── For Students strip ────────────────────────────────────────────── */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-lg">Are you a CS student?</p>
                <p className="text-muted-foreground text-sm">
                  Build your free portfolio and get discovered by recruiters using DevInsight's filters.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="flex-shrink-0">
              <Link to="/for-students">
                Learn more for students <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 } as const}
            whileInView={{ opacity: 1, y: 0 } as const}
            viewport={{ once: true } as const}
            transition={{ duration: 0.5, ease: 'easeOut' as const } as const}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Recruiters love it</h2>
            <p className="text-muted-foreground text-lg">From campus hiring teams to fast-growing startups</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                quote: "We used to spend 3 days screening resumes for a single role. With DevInsight's filters we shortlist 10 candidates in an afternoon.",
                name: 'Neha Kapoor', role: 'Campus Recruiter, Razorpay', initials: 'NK',
              },
              {
                quote: "The Codeforces filter alone saved us from scheduling interviews with candidates who couldn't pass our DSA round.",
                name: 'Siddharth Rao', role: 'Engineering Manager, Zepto', initials: 'SR',
              },
              {
                quote: "I can finally filter by 'must know Docker AND Kubernetes' and get exactly those candidates. No more reading between the lines.",
                name: 'Preethi Nair', role: 'Tech Lead, Sarvam AI', initials: 'PN',
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 } as const}
                whileInView={{ opacity: 1, y: 0 } as const}
                viewport={{ once: true } as const}
                transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' as const } as const}
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex mb-3">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">"{t.quote}"</p>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 } as const}
            whileInView={{ opacity: 1, y: 0 } as const}
            viewport={{ once: true } as const}
            transition={{ duration: 0.5, ease: 'easeOut' as const } as const}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to hire smarter?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
              Join 180+ companies already using DevInsight to find top CS talent faster than ever.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="text-base px-8 h-12">
                <Link to="/signup?role=recruiter">
                  <Building2 className="mr-2 h-4 w-4" /> Start as Recruiter
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 h-12 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/signup?role=student">
                  <Users className="mr-2 h-4 w-4" /> Join as Student
                </Link>
              </Button>
            </div>
            <p className="text-primary-foreground/60 text-sm mt-6">Free to start · No credit card required</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
