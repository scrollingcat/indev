import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import {
  Github, Linkedin, Globe, Code2, TrendingUp,
  GraduationCap, Trophy, Award, FolderOpen, ExternalLink,
  Calendar, Users, BookOpen, Zap, Share2,
  BarChart3, Link2,
} from 'lucide-react';
import { toast } from 'sonner';

// ─── Types ────────────────────────────────────────────────────────────────────

type Profile = {
  id: string; name: string; bio: string | null; university: string | null;
  graduationYear: number | null; major: string | null;
  linkedinUrl: string | null; githubUsername: string | null;
  leetcodeUsername: string | null; codeforcesUsername: string | null;
  websiteUrl: string | null; role: string; createdAt: string;
};

type Stats = {
  githubStars: number; githubRepos: number; githubFollowers: number; githubContributions: number;
  leetcodeSolved: number; leetcodeEasy: number; leetcodeMedium: number; leetcodeHard: number; leetcodeRating: number;
  codeforcesRating: number; codeforcesMaxRating: number; codeforcesRank: string | null; codeforcesSolved: number;
} | null;

type Achievement = {
  id: string; title: string; type: string; position: string | null;
  organizer: string | null; description: string | null; date: string | null;
  proofUrl: string | null; teamSize: number | null;
};

type Certification = {
  id: string; title: string; issuer: string; issueDate: string | null;
  expiryDate: string | null; credentialId: string | null; credentialUrl: string | null;
  skills: string[];
};

type Project = {
  id: string; title: string; description: string | null; techStack: string[];
  liveUrl: string | null; githubUrl: string | null; type: string; featured: boolean;
};

type Education = {
  id: string; institution: string; degree: string; field: string | null;
  startYear: number | null; endYear: number | null; gpa: string | null; description: string | null;
};

type Skill = { id: string; skill: string; level: string };

type ProfileData = {
  profile: Profile; stats: Stats; achievements: Achievement[];
  certifications: Certification[]; projects: Project[];
  education: Education[]; skills: Skill[];
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

const levelColors: Record<string, string> = {
  beginner: 'bg-gray-100 text-gray-600',
  intermediate: 'bg-blue-100 text-blue-700',
  advanced: 'bg-purple-100 text-purple-700',
  expert: 'bg-orange-100 text-orange-700',
};

const cfRankColors: Record<string, string> = {
  newbie: 'text-gray-500', pupil: 'text-green-600', specialist: 'text-cyan-600',
  expert: 'text-blue-600', 'candidate master': 'text-purple-600',
  master: 'text-orange-500', 'international master': 'text-orange-600',
  grandmaster: 'text-red-600', 'international grandmaster': 'text-red-700',
  'legendary grandmaster': 'text-red-800',
};

function formatDate(d: string | null) {
  if (!d) return '';
  try { return new Date(d).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }); }
  catch { return d; }
}

function SectionHeader({ icon: Icon, title, count }: { icon: any; title: string; count?: number }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h2 className="text-xl font-bold">{title}</h2>
      {count !== undefined && (
        <Badge variant="secondary" className="ml-auto">{count}</Badge>
      )}
    </div>
  );
}

// ─── Skeleton loader ──────────────────────────────────────────────────────────

function ProfileSkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="flex gap-6 items-start">
        <Skeleton className="h-24 w-24 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-72" />
          <Skeleton className="h-4 w-56" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
      </div>
      <Skeleton className="h-48 rounded-xl" />
      <Skeleton className="h-48 rounded-xl" />
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function PublicProfilePage() {
  const { username } = useParams<{ username: string }>();
  const [data, setData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!username) return;
    fetch(`/api/public/profile/${username}`)
      .then(async (res) => {
        if (res.status === 404) { setNotFound(true); return; }
        if (!res.ok) throw new Error('Failed');
        setData(await res.json());
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [username]);

  function copyLink() {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Profile link copied!');
  }

  if (loading) return <ProfileSkeleton />;

  if (notFound) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <Users className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold mb-3">Profile not found</h1>
        <p className="text-muted-foreground mb-8">
          This profile doesn't exist or has been set to private.
        </p>
        <Button asChild>
          <Link to="/">Back to DevInsight</Link>
        </Button>
      </div>
    );
  }

  if (!data) return null;
  const { profile, stats, achievements, certifications, projects, education, skills } = data;

  const initials = profile.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <>
      <title>{profile.name} — DevInsight Portfolio</title>
      <meta name="description" content={profile.bio ?? `${profile.name}'s developer portfolio on DevInsight`} />

      <div className="bg-background min-h-screen">
        {/* ── Hero banner ─────────────────────────────────────────────────── */}
        <div className="bg-gradient-to-br from-primary/8 via-background to-muted/30 border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row gap-6 items-start"
            >
              {/* Avatar */}
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-primary/40 to-primary/80 text-primary-foreground font-bold text-3xl flex items-center justify-center flex-shrink-0 shadow-lg">
                {initials}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <h1 className="text-3xl font-bold">{profile.name}</h1>
                    {profile.university && (
                      <p className="text-muted-foreground flex items-center gap-1.5 mt-1">
                        <GraduationCap className="h-4 w-4 flex-shrink-0" />
                        {profile.university}
                        {profile.major && <span>· {profile.major}</span>}
                        {profile.graduationYear && <span>· Class of {profile.graduationYear}</span>}
                      </p>
                    )}
                  </div>
                  <Button variant="outline" size="sm" onClick={copyLink} className="gap-1.5 flex-shrink-0">
                    <Share2 className="h-3.5 w-3.5" /> Share
                  </Button>
                </div>

                {profile.bio && (
                  <p className="text-muted-foreground leading-relaxed mb-4 max-w-2xl">{profile.bio}</p>
                )}

                {/* Social links */}
                <div className="flex flex-wrap gap-3">
                  {profile.githubUsername && (
                    <a
                      href={`https://github.com/${profile.githubUsername}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="h-4 w-4" /> {profile.githubUsername}
                    </a>
                  )}
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Linkedin className="h-4 w-4" /> LinkedIn
                    </a>
                  )}
                  {profile.leetcodeUsername && (
                    <a
                      href={`https://leetcode.com/${profile.leetcodeUsername}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Code2 className="h-4 w-4" /> LeetCode
                    </a>
                  )}
                  {profile.codeforcesUsername && (
                    <a
                      href={`https://codeforces.com/profile/${profile.codeforcesUsername}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <TrendingUp className="h-4 w-4" /> Codeforces
                    </a>
                  )}
                  {profile.websiteUrl && (
                    <a
                      href={profile.websiteUrl}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Globe className="h-4 w-4" /> Website
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">

          {/* Coding Stats */}
          {stats && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <SectionHeader icon={BarChart3} title="Coding Stats" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* GitHub */}
                {profile.githubUsername && (
                  <Card>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Github className="h-5 w-5" />
                        <span className="font-semibold">GitHub</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-primary">{stats.githubRepos}</p>
                          <p className="text-xs text-muted-foreground">Repos</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-primary">{stats.githubStars}</p>
                          <p className="text-xs text-muted-foreground">Stars</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">{stats.githubFollowers}</p>
                          <p className="text-xs text-muted-foreground">Followers</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">{stats.githubContributions}</p>
                          <p className="text-xs text-muted-foreground">Contributions</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* LeetCode */}
                {profile.leetcodeUsername && (
                  <Card>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Code2 className="h-5 w-5 text-yellow-500" />
                        <span className="font-semibold">LeetCode</span>
                      </div>
                      <div className="text-center mb-3">
                        <p className="text-3xl font-bold text-primary">{stats.leetcodeSolved}</p>
                        <p className="text-xs text-muted-foreground">Problems Solved</p>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-green-600 font-medium">Easy {stats.leetcodeEasy}</span>
                        <span className="text-yellow-600 font-medium">Med {stats.leetcodeMedium}</span>
                        <span className="text-red-600 font-medium">Hard {stats.leetcodeHard}</span>
                      </div>
                      {stats.leetcodeRating > 0 && (
                        <p className="text-xs text-center text-muted-foreground mt-2">Rating: {stats.leetcodeRating}</p>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Codeforces */}
                {profile.codeforcesUsername && (
                  <Card>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="h-5 w-5 text-blue-500" />
                        <span className="font-semibold">Codeforces</span>
                      </div>
                      <div className="text-center mb-3">
                        <p className="text-3xl font-bold text-primary">{stats.codeforcesRating}</p>
                        <p className="text-xs text-muted-foreground">Current Rating</p>
                      </div>
                      {stats.codeforcesRank && (
                        <p className={`text-xs text-center font-semibold capitalize ${cfRankColors[stats.codeforcesRank.toLowerCase()] ?? 'text-muted-foreground'}`}>
                          {stats.codeforcesRank}
                        </p>
                      )}
                      <p className="text-xs text-center text-muted-foreground mt-1">
                        Max: {stats.codeforcesMaxRating} · {stats.codeforcesSolved} solved
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </motion.section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <SectionHeader icon={Zap} title="Skills" count={skills.length} />
              <Card>
                <CardContent className="p-6">
                  {(['expert', 'advanced', 'intermediate', 'beginner'] as const).map((level) => {
                    const levelSkills = skills.filter((s) => s.level === level);
                    if (levelSkills.length === 0) return null;
                    return (
                      <div key={level} className="mb-4 last:mb-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2 capitalize">{level}</p>
                        <div className="flex flex-wrap gap-2">
                          {levelSkills.map((s) => (
                            <span key={s.id} className={`text-sm px-3 py-1 rounded-full font-medium ${levelColors[s.level] ?? 'bg-muted text-muted-foreground'}`}>
                              {s.skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </motion.section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <SectionHeader icon={FolderOpen} title="Projects" count={projects.length} />
              <div className="grid gap-4 sm:grid-cols-2">
                {projects
                  .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
                  .map((p, i) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                    >
                      <Card className={`h-full hover:shadow-md transition-shadow ${p.featured ? 'border-primary/30 bg-primary/5' : ''}`}>
                        <CardContent className="p-5 flex flex-col h-full">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-bold text-base leading-tight">{p.title}</h3>
                            <div className="flex gap-1 flex-shrink-0">
                              {p.featured && <Badge className="text-xs bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">Featured</Badge>}
                              <Badge variant="outline" className="text-xs capitalize">{p.type}</Badge>
                            </div>
                          </div>
                          {p.description && (
                            <p className="text-sm text-muted-foreground mb-3 leading-relaxed flex-1">{p.description}</p>
                          )}
                          {p.techStack && p.techStack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {p.techStack.map((t) => (
                                <span key={t} className="text-xs bg-muted px-2 py-0.5 rounded-full">{t}</span>
                              ))}
                            </div>
                          )}
                          <div className="flex gap-3 mt-auto">
                            {p.liveUrl && (
                              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-primary hover:underline">
                                <ExternalLink className="h-3 w-3" /> Live
                              </a>
                            )}
                            {p.githubUrl && (
                              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                                <Github className="h-3 w-3" /> Source
                              </a>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <SectionHeader icon={Trophy} title="Achievements" count={achievements.length} />
              <div className="space-y-3">
                {achievements
                  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
                  .map((a, i) => (
                    <motion.div
                      key={a.id}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <Card>
                        <CardContent className="p-4 flex gap-4">
                          <div className="h-10 w-10 rounded-lg bg-yellow-50 flex items-center justify-center flex-shrink-0">
                            <Trophy className="h-5 w-5 text-yellow-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                              <h3 className="font-semibold text-sm">{a.title}</h3>
                              <div className="flex gap-1.5 flex-shrink-0">
                                {a.position && <Badge className="text-xs bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-100">{a.position}</Badge>}
                                <Badge variant="outline" className="text-xs capitalize">{a.type}</Badge>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                              {a.organizer && <span>{a.organizer}</span>}
                              {a.date && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(a.date)}</span>}
                              {a.teamSize && <span className="flex items-center gap-1"><Users className="h-3 w-3" />Team of {a.teamSize}</span>}
                            </div>
                            {a.description && <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{a.description}</p>}
                            {a.proofUrl && (
                              <a href={a.proofUrl} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1">
                                <Link2 className="h-3 w-3" /> View proof
                              </a>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <SectionHeader icon={Award} title="Certifications" count={certifications.length} />
              <div className="grid gap-3 sm:grid-cols-2">
                {certifications
                  .sort((a, b) => (b.issueDate ?? '').localeCompare(a.issueDate ?? ''))
                  .map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <Card className="h-full">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="h-9 w-9 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                              <Award className="h-4 w-4 text-blue-500" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-sm leading-tight mb-0.5">{c.title}</p>
                              <p className="text-xs text-muted-foreground mb-1">{c.issuer}</p>
                              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-2">
                                {c.issueDate && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(c.issueDate)}</span>}
                                {c.credentialId && <span>ID: {c.credentialId}</span>}
                              </div>
                              {c.skills && c.skills.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                  {c.skills.map((s) => (
                                    <span key={s} className="text-xs bg-muted px-1.5 py-0.5 rounded-full">{s}</span>
                                  ))}
                                </div>
                              )}
                              {c.credentialUrl && (
                                <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2">
                                  <ExternalLink className="h-3 w-3" /> Verify
                                </a>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <SectionHeader icon={BookOpen} title="Education" count={education.length} />
              <div className="space-y-3">
                {education
                  .sort((a, b) => (b.endYear ?? 0) - (a.endYear ?? 0))
                  .map((e, i) => (
                    <motion.div
                      key={e.id}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <Card>
                        <CardContent className="p-4 flex gap-4">
                          <div className="h-10 w-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                            <GraduationCap className="h-5 w-5 text-purple-500" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{e.institution}</p>
                            <p className="text-sm text-muted-foreground">
                              {e.degree}{e.field ? ` in ${e.field}` : ''}
                            </p>
                            <div className="flex gap-3 text-xs text-muted-foreground mt-1">
                              {(e.startYear || e.endYear) && (
                                <span>{e.startYear ?? '?'} – {e.endYear ?? 'Present'}</span>
                              )}
                              {e.gpa && <span>GPA: {e.gpa}</span>}
                            </div>
                            {e.description && <p className="text-xs text-muted-foreground mt-1">{e.description}</p>}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </motion.section>
          )}

          {/* Footer CTA */}
          <Separator />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Code2 className="h-4 w-4 text-primary" />
              <span>Powered by <Link to="/" className="text-primary hover:underline font-medium">DevInsight</Link></span>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={copyLink} className="gap-1.5">
                <Share2 className="h-3.5 w-3.5" /> Share Profile
              </Button>
              <Button size="sm" asChild>
                <Link to="/signup?role=student">Build Your Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
