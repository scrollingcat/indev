/**
 * GET /api/recruiter/candidates/:candidateId
 * Full profile of a single candidate including all portfolio data.
 */
import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import {
  user, codingStats, achievement, certification, project, education,
  savedCandidate, recruiterNote,
} from '@/server/db/schema.js';
import { eq, and } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { candidateId } = req.params;

    const [candidate] = await db
      .select()
      .from(user)
      .where(and(eq(user.id, candidateId), eq(user.isPublic, true)));

    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });

    const [stats, achievements, certifications, projects, educations, savedRow, notes] = await Promise.all([
      db.select().from(codingStats).where(eq(codingStats.userId, candidateId)),
      db.select().from(achievement).where(eq(achievement.userId, candidateId)),
      db.select().from(certification).where(eq(certification.userId, candidateId)),
      db.select().from(project).where(eq(project.userId, candidateId)),
      db.select().from(education).where(eq(education.userId, candidateId)),
      db.select().from(savedCandidate).where(
        and(eq(savedCandidate.recruiterId, session.user.id), eq(savedCandidate.candidateId, candidateId))
      ),
      db.select().from(recruiterNote).where(
        and(eq(recruiterNote.recruiterId, session.user.id), eq(recruiterNote.candidateId, candidateId))
      ),
    ]);

    // Strip sensitive fields
    const { email, ...publicProfile } = candidate;

    res.json({
      profile: publicProfile,
      stats: stats[0] || null,
      achievements,
      certifications,
      projects,
      education: educations,
      saved: savedRow[0] || null,
      notes,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch candidate', message: String(error) });
  }
}
