/**
 * GET /api/recruiter/stats
 * Overview stats for the recruiter dashboard.
 */
import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { savedCandidate, recruiterNote, user } from '@/server/db/schema.js';
import { eq, count } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const [savedCount, notesCount, totalStudents] = await Promise.all([
      db.select({ count: count() }).from(savedCandidate).where(eq(savedCandidate.recruiterId, session.user.id)),
      db.select({ count: count() }).from(recruiterNote).where(eq(recruiterNote.recruiterId, session.user.id)),
      db.select({ count: count() }).from(user).where(eq(user.role, 'student')),
    ]);

    res.json({
      savedCandidates: savedCount[0]?.count ?? 0,
      notesAdded: notesCount[0]?.count ?? 0,
      totalStudents: totalStudents[0]?.count ?? 0,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats', message: String(error) });
  }
}
