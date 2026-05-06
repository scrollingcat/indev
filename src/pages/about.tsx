import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  Sparkles, Target, Heart, Zap, Users, Code2, GraduationCap,
  Building2, ArrowRight, Linkedin, Github, Globe, CheckCircle2,
  TrendingUp, BarChart3, Filter, Star,
} from 'lucide-react';

const TEAM = [
  {
    name: 'Rahul Verma', role: 'Co-founder & CEO', initials: 'RV',
    bio: 'Former SDE at Google. Frustrated by how broken campus hiring was, he left to fix it.',
    linkedin: '#', github: '#',
  },
  {
    name: 'Divya Menon', role: 'Co-founder & CTO', initials: 'DM',
    bio: 'Ex-Codeforces Grandmaster. Built the search and filter engine that powers DevInsight.',
    linkedin: '#', github: '#',
  },
  {
    name: 'Aakash Joshi', role: 'Head of Product', initials: 'AJ',
    bio: 'Previously at Razorpay. Obsessed with reducing friction in the hiring workflow.',
    linkedin: '#', github: '#',
  },
  {
    name: 'Tanvi Reddy', role: 'Head of Growth', initials: 'TR',
    bio: 'Built partnerships with 50+ college placement cells across India in year one.',
    linkedin: '#', github: '#',
  },
];

const VALUES = [
  {
    icon: Target,
    title: 'Signal over noise',
    desc: 'A LeetCode score tells you more than a bullet point. We surface the data that actually predicts engineering ability.',
    color: 'text-blue-500', bg: 'bg-blue-50',
  },
  {
    icon: Heart,
    title: 'Students first',
    desc: 'DevInsight is free for students — always. We believe every talented developer deserves to be found, regardless of their college brand.',
    color: 'text-red-500', bg: 'bg-red-50',
  },
  {
    icon: Zap,
    title: 'Speed matters',
    desc: 'Great candidates get multiple offers fast. We built DevInsight so recruiters can shortlist in 30 seconds, not 3 days.',
    color: 'text-yellow-500', bg: 'bg-yellow-50',
  },
  {
    icon: CheckCircle2,
    title: 'Verified over claimed',
    desc: 'Anyone can write "expert in Python" on a resume. We show the GitHub repos, LeetCode count, and Codeforces rating that back it up.',
    color: 'text-green-500', bg: 'bg-green-50',
  },
  {
    icon: Users,
    title: 'Fair evaluation',
    desc: 'Filters don\'t care about college prestige. A student from a tier-3 college with a 2000 CF rating shows up right next to an IITian.',
    color: 'text-purple-500', bg: 'bg-purple-50',
  },
  {
    icon: Globe,
    title: 'Built for India, ready for the world',
    desc: 'We started with Indian CS students and the companies hiring them. The platform is designed to scale globally.',
    color: 'text-teal-500', bg: 'bg-teal-50',
  },
];

const MILESTONES = [
  { year: '2023', title: 'The idea', desc: 'Rahul and Divya met at a hackathon and spent 6 hours complaining about how bad campus hiring was. DevInsight was born on a napkin.' },
  { year: 'Jan 2024', title: 'First build', desc: 'Launched a private beta with 50 students from IIT Bombay and NIT Trichy. Recruiters from 3 startups signed up within the first week.' },
  { year: 'Jun 2024', title: 'Public launch', desc: 'Opened to all students. Reached 500 profiles in 30 days. Added the 14-filter search engine based on recruiter feedback.' },
  { year: 'Jan 2025', title: 'Scale', desc: 'Crossed 2,400 student profiles. 180+ companies actively searching. Launched pipeline management and private evaluations.' },
  { year: '2025+', title: 'What\'s next', desc: 'Teacher evaluation panels, AI-powered candidate matching, and expanding beyond India to Southeast Asia and the Middle East.' },
];

export default function AboutPage() {
  return (
    <>
      <title>About DevInsight — Our Mission & Team</title>
      <meta
        name="description"
        content="DevInsight was built to fix campus hiring. Learn about our mission, our team, and why we believe skills should speak louder than resumes."
      />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-background pt-20 pb-16">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-5 gap-1.5 px-3 py-1 text-sm bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Sparkles className="h-3.5 w-3.5" /> Our Story
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 leading-tight">
              We're fixing how the world{' '}
              <span className="text-primary">hires developers</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              DevInsight was born from a simple frustration: the best engineers don't always have the
              best-looking resumes. We built a platform where skills, code, and real achievements
              speak louder than bullet points and brand names.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="px-8 h-12">
                <Link to="/signup">
                  Join DevInsight <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="px-8 h-12">
                <Link to="/for-recruiters">For Recruiters</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ─────────────────────────────────────────────────────── */}
      <section className="py-12 bg-muted/30 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, value: '2,400+', label: 'Student profiles' },
              { icon: Building2, value: '180+', label: 'Companies hiring' },
              { icon: Filter, value: '14', label: 'Filter parameters' },
              { icon: Star, value: '4.9/5', label: 'Recruiter rating' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <s.icon className="h-5 w-5 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ───────────────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                <Target className="h-3.5 w-3.5 mr-1.5" /> Our Mission
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-5">
                Make skills the only thing that matters
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Every year, thousands of talented CS students from non-IIT colleges get overlooked
                because their resume doesn't have the right brand name at the top. Meanwhile,
                recruiters waste weeks sifting through resumes that all look the same.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                We built DevInsight to break that cycle. When a recruiter filters for "React +
                Node.js + LeetCode 600+" they get exactly those candidates — from IIT Bombay and
                from Tier-3 colleges alike. The filter doesn't know the difference. It just finds
                the skill.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                That's the world we're building: one where a 2000-rated Codeforces student from
                a small town gets the same shot as anyone else.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              {[
                { icon: Code2, title: 'Real coding data', desc: 'LeetCode, Codeforces, and GitHub — not self-reported, not guessable.' },
                { icon: GraduationCap, title: 'Every college welcome', desc: 'Filters are blind to prestige. Skill is the only currency.' },
                { icon: TrendingUp, title: 'Verified achievements', desc: 'Hackathon wins with proof URLs. Certifications with credential IDs.' },
                { icon: BarChart3, title: 'Data-driven hiring', desc: 'Recruiters make decisions on numbers, not gut feel.' },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="flex gap-4 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-shadow"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-0.5">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Heart className="h-3.5 w-3.5 mr-1.5" /> What We Believe
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our values</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Six principles that guide every decision we make at DevInsight.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className={`h-11 w-11 rounded-xl ${v.bg} flex items-center justify-center mb-4`}>
                      <v.icon className={`h-5 w-5 ${v.color}`} />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Zap className="h-3.5 w-3.5 mr-1.5" /> Our Journey
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">How we got here</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-6 pl-14 relative"
                >
                  <div className="absolute left-0 top-1 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold text-center leading-tight">
                    {m.year.includes(' ') ? m.year.split(' ').map((w, j) => <span key={j} className="block">{w}</span>) : m.year}
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-lg mb-1">{m.title}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────────────────────── */}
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
              <Users className="h-3.5 w-3.5 mr-1.5" /> The Team
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built by people who've been there</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Every person on our team has either been a CS student frustrated by the hiring process,
              or a recruiter frustrated by the tools available to them.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow text-center">
                  <CardContent className="p-6">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/30 to-primary/60 text-primary font-bold text-xl flex items-center justify-center mx-auto mb-4">
                      {member.initials}
                    </div>
                    <p className="font-bold text-base mb-0.5">{member.name}</p>
                    <p className="text-xs text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{member.bio}</p>
                    <div className="flex items-center justify-center gap-3">
                      <a href={member.linkedin} className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a href={member.github} className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
                        <Github className="h-4 w-4" />
                      </a>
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
              Join us in fixing how developers get hired
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
              Whether you're a student who wants to be found, or a recruiter who wants to find
              better — DevInsight is for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" asChild className="text-base px-8 h-12">
                <Link to="/signup?role=recruiter">
                  <Building2 className="mr-2 h-4 w-4" /> Start Recruiting
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 h-12 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/signup?role=student">
                  <GraduationCap className="mr-2 h-4 w-4" /> Build Your Portfolio
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/60">
              Have questions?{' '}
              <a href="mailto:hello@devinsight.app" className="underline hover:text-primary-foreground transition-colors">
                hello@devinsight.app
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
