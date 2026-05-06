import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ArrowRight, CheckCircle2, Star, GitBranch, Code2, TrendingUp,
  GraduationCap, Trophy, Award, BookOpen, Globe, Linkedin,
  Eye, EyeOff, Zap, BarChart3, Briefcase, Shield,
  Sparkles, ChevronRight, Layers, FileText, Target, Bell,
  Lock, Rocket, Heart, PenLine, Hash, Cpu, Database,
  MonitorSmartphone, Search, UserCheck, Building2,
} from 'lucide-react';

// ─── Data ─────────────────────────────────────────────────────────────────────

const CORE_BENEFITS = [
  {
    icon: Layers,
    title: 'One Portfolio for Everything',
    desc: 'Stop juggling a dozen links. Your GitHub, LeetCode, Codeforces, projects, certifications, achievements, and education — all in one clean, shareable profile.',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Eye,
    title: 'Visible to the Right Recruiters',
    desc: 'Recruiters at top companies actively search DevInsight for candidates. When your profile is public, you get discovered — no cold applications needed.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: BarChart3,
    title: 'Showcase Real Coding Stats',
    desc: 'Display your LeetCode problems solved, Codeforces rating, and GitHub repositories side by side. Let your numbers speak louder than your resume.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    icon: Trophy,
    title: 'Highlight Hackathons & Awards',
    desc: 'Log every hackathon win, coding contest rank, and academic award with position, organizer, team size, and proof URL. Build a trophy shelf that impresses.',
    color: 'text-yellow-500',
    bg: 'bg-yellow-50',
  },
  {
    icon: Award,
    title: 'Certifications That Count',
    desc: 'Add AWS, Google, Meta, or any certification with issuer, dates, credential ID, and a verification link. Recruiters can validate in one click.',
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    icon: Rocket,
    title: 'Feature Your Best Projects',
    desc: 'Showcase deployed apps with tech stack tags, live URLs, and GitHub links. Mark your best work as featured so it always appears first.',
    color: 'text-red-500',
    bg: 'bg-red-50',
  },
  {
    icon: Target,
    title: 'Skill Tags with Proficiency',
    desc: 'Tag your skills as Beginner, Intermediate, Advanced, or Expert. Recruiters filter by required skills — the more accurate your tags, the better your matches.',
    color: 'text-teal-500',
    bg: 'bg-teal-50',
  },
  {
    icon: EyeOff,
    title: 'Full Privacy Control',
    desc: 'Toggle your profile between public and private at any time. You decide when you\'re ready to be discovered — no pressure, no spam.',
    color: 'text-slate-500',
    bg: 'bg-slate-50',
  },
  {
    icon: BookOpen,
    title: 'Education Timeline',
    desc: 'Add your degrees, institutions, fields of study, GPA, and years. Build a complete academic record that complements your technical skills.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
];

const ALL_BENEFITS = [
  { icon: FileText, text: 'Structured portfolio that replaces a traditional resume' },
  { icon: Search, text: 'Appear in recruiter searches without applying anywhere' },
  { icon: Linkedin, text: 'LinkedIn & personal website links on your profile' },
  { icon: Globe, text: 'Shareable public profile URL you can put anywhere' },
  { icon: GitBranch, text: 'GitHub repository count displayed prominently' },
  { icon: Code2, text: 'LeetCode problems solved — filter recruiters use most' },
  { icon: TrendingUp, text: 'Codeforces rating visible to competitive programming fans' },
  { icon: Hash, text: 'Skill autocomplete from a curated list of 30+ technologies' },
  { icon: Cpu, text: 'Tech stack tags on every project you add' },
  { icon: Database, text: 'Credential IDs stored for every certification' },
  { icon: Trophy, text: 'Hackathon positions with proof URLs for verification' },
  { icon: Award, text: 'Certification verification links for instant validation' },
  { icon: GraduationCap, text: 'GPA and field of study visible to academic recruiters' },
  { icon: Briefcase, text: 'Pipeline visibility — know when a recruiter shortlists you' },
  { icon: Star, text: 'Star ratings from recruiters help you understand your standing' },
  { icon: UserCheck, text: 'Recruiter notes give you private feedback on your profile' },
  { icon: MonitorSmartphone, text: 'Fully responsive — looks great on any device' },
  { icon: Shield, text: 'Your data is yours — delete or hide anytime' },
  { icon: Lock, text: 'Private profile mode keeps you invisible until you\'re ready' },
  { icon: Bell, text: 'Portfolio completeness tracker shows exactly what to fill in' },
  { icon: PenLine, text: 'Bio section to tell your story in your own words' },
  { icon: Building2, text: 'University and major fields help you appear in campus filters' },
  { icon: Heart, text: 'Featured project flag puts your best work front and center' },
  { icon: Zap, text: 'Quick-add popular skills with one click' },
];

const DASHBOARD_SECTIONS = [
  { label: 'Overview', desc: 'Portfolio completeness score + stat cards', icon: BarChart3, color: 'bg-blue-500' },
  { label: 'Projects', desc: 'Deployed apps with tech stack & live URLs', icon: Rocket, color: 'bg-purple-500' },
  { label: 'Achievements', desc: 'Hackathons, awards, contest rankings', icon: Trophy, color: 'bg-yellow-500' },
  { label: 'Certifications', desc: 'Verified certs with credential IDs', icon: Award, color: 'bg-green-500' },
  { label: 'Coding Stats', desc: 'GitHub, LeetCode, Codeforces metrics', icon: Code2, color: 'bg-orange-500' },
  { label: 'Education', desc: 'Degrees, GPA, institutions, years', icon: GraduationCap, color: 'bg-teal-500' },
  { label: 'Profile & Skills', desc: 'Bio, links, skill tags with proficiency', icon: UserCheck, color: 'bg-red-500' },
];

const TESTIMONIALS = [
  {
    quote: "I got a DM from a Razorpay recruiter within a week of making my profile public. I hadn't applied anywhere. DevInsight just works.",
    name: 'Aditya Kumar',
    role: 'SDE Intern, Razorpay · IIT Kharagpur',
    initials: 'AK',
  },
  {
    quote: "Finally a place where my Codeforces rating actually matters. Recruiters who care about competitive programming find me here.",
    name: 'Meera Pillai',
    role: 'Software Engineer, Atlassian · NIT Trichy',
    initials: 'MP',
  },
  {
    quote: "The portfolio completeness tracker told me exactly what was missing. Filled it in over a weekend and started getting noticed.",
    name: 'Varun Joshi',
    role: 'Backend Intern, Zepto · BITS Pilani',
    initials: 'VJ',
  },
  {
    quote: "I used to send 50 cold applications a month. Now I keep my DevInsight profile updated and let recruiters come to me.",
    name: 'Tanvi Reddy',
    role: 'ML Engineer, Sarvam AI · IIT Delhi',
    initials: 'TR',
  },
];

const STATS = [
  { value: '2,400+', label: 'Student profiles' },
  { value: '180+', label: 'Companies hiring' },
  { value: '7', label: 'Dashboard sections' },
  { value: 'Free', label: 'Always for students' },
];

// ─── Mock Profile Card ────────────────────────────────────────────────────────

function MockProfileCard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'skills'>('overview');

  return (
    <div className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden max-w-lg mx-auto">
      {/* Browser chrome */}
      <div className="bg-muted/60 border-b border-border px-4 py-3 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-4 bg-background rounded-md px-3 py-1 text-xs text-muted-foreground border border-border">
          devinsight.app/dashboard
        </div>
      </div>

      <div className="p-5">
        {/* Profile header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary/30 to-primary/60 flex items-center justify-center text-primary font-bold text-xl">
            A
          </div>
          <div>
            <p className="font-bold text-lg">Arjun Mehta</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <GraduationCap className="h-3.5 w-3.5" /> IIT Bombay · CS · 2025
            </p>
            <div className="flex gap-1 mt-1">
              <Badge className="text-xs bg-green-100 text-green-700 border-green-200 hover:bg-green-100">Public</Badge>
              <Badge variant="outline" className="text-xs">Open to work</Badge>
            </div>
          </div>
          <div className="ml-auto text-right">
            <p className="text-xs text-muted-foreground">Completeness</p>
            <p className="text-2xl font-bold text-primary">92%</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-4 bg-muted/50 rounded-lg p-1">
          {(['overview', 'projects', 'skills'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`flex-1 text-xs py-1.5 rounded-md capitalize font-medium transition-all ${
                activeTab === t ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: GitBranch, label: 'GitHub Repos', value: '42', color: 'text-gray-600' },
                { icon: Code2, label: 'LeetCode', value: '680', color: 'text-orange-500' },
                { icon: TrendingUp, label: 'Codeforces', value: '1847', color: 'text-blue-500' },
              ].map((s) => (
                <div key={s.label} className="bg-muted/50 rounded-lg p-2.5 text-center">
                  <s.icon className={`h-4 w-4 mx-auto mb-1 ${s.color}`} />
                  <p className="font-bold text-sm">{s.value}</p>
                  <p className="text-xs text-muted-foreground leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-muted/30 rounded-lg p-3">
              <p className="text-xs font-medium mb-2">Recent Achievement</p>
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium">Smart India Hackathon — 1st Place</p>
                  <p className="text-xs text-muted-foreground">MHRD · Team of 6 · 2024</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-2">
            {[
              { name: 'CodeCollab', desc: 'Real-time collaborative code editor', stack: ['React', 'Node.js', 'WebSocket'], featured: true },
              { name: 'AlgoViz', desc: 'Algorithm visualizer for DSA learning', stack: ['TypeScript', 'Canvas API'], featured: false },
            ].map((p) => (
              <div key={p.name} className="border border-border rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-semibold">{p.name}</p>
                  {p.featured && <Badge className="text-xs bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">Featured</Badge>}
                </div>
                <p className="text-xs text-muted-foreground mb-2">{p.desc}</p>
                <div className="flex gap-1 flex-wrap">
                  {p.stack.map((t) => (
                    <span key={t} className="text-xs bg-muted px-1.5 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-2">
            {[
              { skill: 'C++', level: 'expert', color: 'bg-orange-100 text-orange-700' },
              { skill: 'React', level: 'advanced', color: 'bg-purple-100 text-purple-700' },
              { skill: 'Python', level: 'advanced', color: 'bg-purple-100 text-purple-700' },
              { skill: 'System Design', level: 'intermediate', color: 'bg-blue-100 text-blue-700' },
              { skill: 'Docker', level: 'intermediate', color: 'bg-blue-100 text-blue-700' },
              { skill: 'Rust', level: 'beginner', color: 'bg-gray-100 text-gray-600' },
            ].map((s) => (
              <div key={s.skill} className="flex items-center justify-between">
                <span className="text-sm">{s.skill}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${s.color}`}>{s.level}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ForStudentsPage() {
  return (
    <>
      <title>For Students - DevInsight</title>
      <meta name="description" content="Build your developer portfolio, showcase coding stats, and get discovered by top recruiters — all for free on DevInsight." />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-background pt-20 pb-16">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-5 gap-1.5 px-3 py-1 text-sm bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                <GraduationCap className="h-3.5 w-3.5" /> For CS & Engineering Students
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-tight">
                Your skills deserve a{' '}
                <span className="text-primary">portfolio that proves it</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                DevInsight is the free developer portfolio platform built for college students.
                Showcase your projects, coding stats, certifications, and achievements — then let
                recruiters from top companies find you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="text-base px-8 h-12">
                  <Link to="/signup">
                    Build Your Portfolio Free <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-base px-8 h-12">
                  <a href="#benefits">
                    See All Benefits <ChevronRight className="ml-1 h-4 w-4" />
                  </a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                Free forever for students. No credit card required.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <MockProfileCard />
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto text-center"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Core Benefits ─────────────────────────────────────────────────── */}
      <section id="benefits" className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" /> Core Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything in one place</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Nine powerful features designed specifically for CS and engineering students trying to stand out.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_BENEFITS.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-200">
                  <CardContent className="p-6">
                    <div className={`h-11 w-11 rounded-xl ${b.bg} flex items-center justify-center mb-4`}>
                      <b.icon className={`h-5 w-5 ${b.color}`} />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{b.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dashboard Sections ────────────────────────────────────────────── */}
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
              <Layers className="h-3.5 w-3.5 mr-1.5" /> Your Dashboard
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">7 sections. One complete picture.</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Your student dashboard is organized into dedicated sections so every part of your profile gets the attention it deserves.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DASHBOARD_SECTIONS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className={`rounded-2xl p-5 border border-border bg-card hover:shadow-md transition-shadow ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className={`h-10 w-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon className="h-5 w-5 text-white" />
                </div>
                <p className="font-semibold mb-1">{s.label}</p>
                <p className="text-sm text-muted-foreground leading-snug">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── All Benefits Checklist ────────────────────────────────────────── */}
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
              <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> Full Benefits List
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">24 reasons to build your profile today</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Every feature is designed to help you get noticed, get evaluated fairly, and get hired faster.
            </p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2">
            {ALL_BENEFITS.map((b, i) => (
              <motion.div
                key={b.text}
                initial={{ opacity: 0, x: i % 2 === 0 ? -10 : 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (i % 12) * 0.04 }}
                className="flex items-start gap-3 bg-card border border-border rounded-xl p-4 hover:shadow-sm transition-shadow"
              >
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <b.icon className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm leading-relaxed">{b.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Rocket className="h-3.5 w-3.5 mr-1.5" /> Get Started
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Up and running in 10 minutes</h2>
          </motion.div>

          <div className="space-y-8 max-w-3xl mx-auto">
            {[
              {
                step: '01', icon: UserCheck,
                title: 'Create your free account',
                desc: 'Sign up with your email. Choose the Student role. No credit card, no trial period — free forever.',
              },
              {
                step: '02', icon: Layers,
                title: 'Fill in your 7 dashboard sections',
                desc: 'Add your projects, achievements, certifications, coding stats, education, and skills. The completeness tracker shows you exactly what\'s missing.',
              },
              {
                step: '03', icon: Globe,
                title: 'Make your profile public',
                desc: 'Flip the public toggle when you\'re ready. Your profile is now searchable by recruiters filtering for your exact skills and stats.',
              },
              {
                step: '04', icon: Briefcase,
                title: 'Get discovered and hired',
                desc: 'Recruiters shortlist you, leave evaluations, and reach out directly. You can also share your profile URL on LinkedIn, GitHub, or your resume.',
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
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Students who got noticed</h2>
            <p className="text-muted-foreground text-lg">Real stories from students who built their profiles on DevInsight</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className="h-full">
                  <CardContent className="p-5 flex flex-col h-full">
                    <div className="flex mb-3">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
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

      {/* ── Comparison ───────────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Target className="h-3.5 w-3.5 mr-1.5" /> Why DevInsight
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Better than a resume. Better than LinkedIn.</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Traditional tools weren't built for CS students. DevInsight was.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 pr-4 font-semibold text-muted-foreground w-1/3">Feature</th>
                  <th className="text-center py-3 px-4 font-semibold">
                    <span className="text-primary">DevInsight</span>
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Resume</th>
                  <th className="text-center py-3 px-4 font-semibold text-muted-foreground">LinkedIn</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Coding stats (LeetCode, CF, GitHub)', true, false, false],
                  ['Skill proficiency levels', true, false, false],
                  ['Recruiter skill-match filtering', true, false, false],
                  ['Portfolio completeness tracker', true, false, false],
                  ['Hackathon & contest rankings', true, true, false],
                  ['Project tech stack tags', true, true, false],
                  ['Certification credential IDs', true, true, true],
                  ['Recruiter pipeline visibility', true, false, false],
                  ['Private recruiter evaluations', true, false, false],
                  ['Free forever for students', true, true, false],
                ].map(([feature, di, resume, li]) => (
                  <tr key={String(feature)} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 pr-4 text-muted-foreground">{String(feature)}</td>
                    <td className="py-3 px-4 text-center">
                      {di ? <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" /> : <span className="text-muted-foreground/40">—</span>}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {resume ? <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" /> : <span className="text-muted-foreground/40">—</span>}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {li ? <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto" /> : <span className="text-muted-foreground/40">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
              Stop sending cold applications. Start getting found.
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
              Build your free DevInsight profile in 10 minutes and let your skills do the talking.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="text-base px-8 h-12">
                <Link to="/signup">
                  Create Free Profile <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 h-12 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/login">
                  Sign In
                </Link>
              </Button>
            </div>
            <p className="text-primary-foreground/60 text-sm mt-6">
              Free forever for students · No credit card · Takes 10 minutes
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
