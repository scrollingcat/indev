import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  ArrowLeft, Bookmark, BookmarkCheck, Star, Trash2, Github, Linkedin,
  Globe, Code2, TrendingUp, GitBranch, GraduationCap, Trophy, Award,
  FolderOpen, ExternalLink, Calendar, Users, Send,
} from 'lucide-react';
import { toast } from 'sonner';

type CandidateData = {
  profile: any; stats: any; achievements: any[]; certifications: any[];
  projects: any[]; education: any[]; saved: any; notes: any[];
};

const labelOptions = ['shortlisted', 'interviewing', 'offered', 'rejected'];
const labelColors: Record<string, string> = {
  shortlisted: 'bg-blue-100 text-blue-700',
  interviewing: 'bg-yellow-100 text-yellow-700',
  offered: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

export default function CandidateProfilePage() {
  const { candidateId } = useParams<{ candidateId: string }>();
  const [data, setData] = useState<CandidateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [noteContent, setNoteContent] = useState('');
  const [noteRating, setNoteRating] = useState<number>(0);
  const [savingNote, setSavingNote] = useState(false);
  const [savingCandidate, setSavingCandidate] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('shortlisted');

  async function load() {
    try {
      const res = await fetch(`/api/recruiter/candidates/${candidateId}`);
      if (!res.ok) throw new Error('Not found');
      const d = await res.json();
      setData(d);
      if (d.saved?.label) setSelectedLabel(d.saved.label);
    } catch {
      toast.error('Failed to load candidate profile');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (candidateId) load(); }, [candidateId]);

  async function saveCandidate() {
    setSavingCandidate(true);
    try {
      const res = await fetch('/api/recruiter/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidateId, label: selectedLabel }),
      });
      if (res.ok) {
        toast.success(`Candidate ${data?.saved ? 'label updated' : 'saved'}!`);
        load();
      }
    } finally {
      setSavingCandidate(false);
    }
  }

  async function addNote() {
    if (!noteContent.trim()) return;
    setSavingNote(true);
    try {
      const res = await fetch('/api/recruiter/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidateId, content: noteContent, rating: noteRating || null }),
      });
      if (res.ok) {
        toast.success('Note added!');
        setNoteContent('');
        setNoteRating(0);
        load();
      }
    } finally {
      setSavingNote(false);
    }
  }

  async function deleteNote(noteId: string) {
    await fetch(`/api/recruiter/notes/${noteId}`, { method: 'DELETE' });
    setData((prev) => prev ? { ...prev, notes: prev.notes.filter((n) => n.id !== noteId) } : prev);
    toast.success('Note deleted');
  }

  if (loading) return <CandidateSkeleton />;
  if (!data) return (
    <div className="text-center py-20">
      <p className="text-muted-foreground">Candidate not found or profile is private.</p>
      <Button variant="outline" className="mt-4" asChild>
        <Link to="/recruiter/search"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Search</Link>
      </Button>
    </div>
  );

  const { profile, stats, achievements, certifications, projects, education, saved, notes } = data;

  return (
    <div className="space-y-6 max-w-4xl">
      <title>{profile.name} - DevInsight Recruiter</title>

      {/* Back */}
      <Button variant="ghost" size="sm" asChild className="-ml-2">
        <Link to="/recruiter/search">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Search
        </Link>
      </Button>

      {/* Header Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-5 flex-wrap">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-primary">
                {profile.name?.charAt(0)?.toUpperCase() || '?'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold">{profile.name}</h1>
              {(profile.university || profile.major) && (
                <p className="text-muted-foreground flex items-center gap-1 mt-0.5">
                  <GraduationCap className="h-4 w-4" />
                  {[profile.university, profile.major].filter(Boolean).join(' · ')}
                  {profile.graduationYear && ` · Class of ${profile.graduationYear}`}
                </p>
              )}
              {profile.bio && (
                <p className="text-sm text-muted-foreground mt-2 max-w-xl">{profile.bio}</p>
              )}
              {/* Links */}
              <div className="flex gap-3 mt-3 flex-wrap">
                {profile.githubUsername && (
                  <a href={`https://github.com/${profile.githubUsername}`} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                    <Github className="h-4 w-4" /> {profile.githubUsername}
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                )}
                {profile.websiteUrl && (
                  <a href={profile.websiteUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                    <Globe className="h-4 w-4" /> Website
                  </a>
                )}
              </div>
            </div>

            {/* Save Action */}
            <div className="flex flex-col gap-2 flex-shrink-0">
              <Select value={selectedLabel} onValueChange={setSelectedLabel}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {labelOptions.map((l) => (
                    <SelectItem key={l} value={l} className="capitalize">{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={saveCandidate} disabled={savingCandidate} className="w-36">
                {saved
                  ? <><BookmarkCheck className="mr-2 h-4 w-4" /> Update Label</>
                  : <><Bookmark className="mr-2 h-4 w-4" /> Save Candidate</>
                }
              </Button>
              {saved && (
                <Badge className={`text-xs capitalize text-center justify-center ${labelColors[saved.label] || ''}`}>
                  Currently: {saved.label}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Coding Stats */}
          {stats && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" /> Coding Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <MiniStat icon={GitBranch} label="GitHub Repos" value={stats.githubRepos} />
                  <MiniStat icon={GitBranch} label="Contributions" value={stats.githubContributions} />
                  <MiniStat icon={Code2} label="LC Solved" value={stats.leetcodeSolved} color="text-orange-500" />
                  <MiniStat icon={TrendingUp} label="CF Rating" value={stats.codeforcesRating} color="text-blue-500" />
                </div>
                {stats.leetcodeSolved > 0 && (
                  <div className="flex gap-4 mt-4 text-sm">
                    <span className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      Easy: {stats.leetcodeEasy}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-yellow-500" />
                      Medium: {stats.leetcodeMedium}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-red-500" />
                      Hard: {stats.leetcodeHard}
                    </span>
                    {stats.leetcodeRating > 0 && (
                      <span className="text-muted-foreground">Contest: {stats.leetcodeRating}</span>
                    )}
                  </div>
                )}
                {stats.codeforcesRank && (
                  <div className="mt-2">
                    <Badge variant="secondary" className="capitalize">{stats.codeforcesRank}</Badge>
                    {stats.codeforcesMaxRating > 0 && (
                      <span className="text-xs text-muted-foreground ml-2">Max: {stats.codeforcesMaxRating}</span>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <FolderOpen className="h-4 w-4 text-green-500" /> Projects ({projects.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {projects.map((p: any) => (
                  <div key={p.id} className="p-3 rounded-lg bg-muted/50">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-medium text-sm">{p.title}</h4>
                          {p.featured && <Badge className="text-xs bg-yellow-100 text-yellow-700 border-0">Featured</Badge>}
                          <Badge variant="secondary" className="text-xs capitalize">{p.type}</Badge>
                        </div>
                        {p.description && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{p.description}</p>}
                        {p.techStack?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {p.techStack.map((t: string) => (
                              <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        {p.liveUrl && (
                          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost" size="icon" className="h-7 w-7">
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </a>
                        )}
                        {p.githubUrl && (
                          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost" size="icon" className="h-7 w-7">
                              <Github className="h-3 w-3" />
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-yellow-500" /> Achievements ({achievements.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {achievements.map((a: any) => (
                  <div key={a.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <Trophy className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm">{a.title}</span>
                        {a.position && <Badge variant="outline" className="text-xs">{a.position}</Badge>}
                      </div>
                      <div className="flex gap-3 text-xs text-muted-foreground mt-0.5 flex-wrap">
                        {a.organizer && <span>{a.organizer}</span>}
                        {a.date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(a.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                          </span>
                        )}
                        {a.teamSize && (
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" /> Team of {a.teamSize}
                          </span>
                        )}
                      </div>
                    </div>
                    {a.proofUrl && (
                      <a href={a.proofUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 text-muted-foreground" />
                      </a>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Award className="h-4 w-4 text-blue-500" /> Certifications ({certifications.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {certifications.map((c: any) => (
                  <div key={c.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <Award className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{c.title}</p>
                      <p className="text-xs text-muted-foreground">{c.issuer}</p>
                      {c.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {c.skills.map((s: string) => (
                            <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    {c.credentialUrl && (
                      <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 text-muted-foreground" />
                      </a>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Education */}
          {education.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-purple-500" /> Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {education.map((e: any) => (
                  <div key={e.id} className="flex gap-3">
                    <div className="h-9 w-9 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{e.institution}</p>
                      <p className="text-xs text-muted-foreground">
                        {e.degree}{e.field ? ` · ${e.field}` : ''}
                        {(e.startYear || e.endYear) && ` · ${e.startYear}–${e.endYear || 'Present'}`}
                      </p>
                      {e.gpa && <Badge variant="secondary" className="text-xs mt-1">GPA: {e.gpa}</Badge>}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right column — Recruiter Notes */}
        <div className="space-y-4">
          <Card className="sticky top-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Evaluation Notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add note */}
              <div className="space-y-3">
                <Textarea
                  placeholder="Add your evaluation notes..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  rows={3}
                />
                {/* Star rating */}
                <div className="flex items-center gap-1">
                  <span className="text-xs text-muted-foreground mr-1">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNoteRating(star === noteRating ? 0 : star)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`h-4 w-4 transition-colors ${
                          star <= noteRating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <Button
                  size="sm"
                  className="w-full"
                  onClick={addNote}
                  disabled={savingNote || !noteContent.trim()}
                >
                  <Send className="mr-2 h-3 w-3" />
                  {savingNote ? 'Saving...' : 'Add Note'}
                </Button>
              </div>

              {notes.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {notes.map((note: any) => (
                      <div key={note.id} className="p-3 rounded-lg bg-muted/50 text-sm">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="flex gap-0.5">
                            {note.rating && [...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${i < note.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/30'}`}
                              />
                            ))}
                          </div>
                          <button
                            onClick={() => deleteNote(note.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{note.content}</p>
                        <p className="text-xs text-muted-foreground/60 mt-1">
                          {new Date(note.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value, color = 'text-primary' }: any) {
  return (
    <div className="text-center">
      <Icon className={`h-4 w-4 ${color} mx-auto mb-1`} />
      <div className="text-xl font-bold">{value ?? 0}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function CandidateSkeleton() {
  return (
    <div className="space-y-6 max-w-4xl">
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-40 w-full" />
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <Skeleton className="h-32" />
          <Skeleton className="h-48" />
        </div>
        <Skeleton className="h-64" />
      </div>
    </div>
  );
}
