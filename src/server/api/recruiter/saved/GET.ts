/**
 * GET /api/recruiter/saved
 * List all saved candidates for the logged-in recruiter.
 */
import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { savedCandidate, user, codingStats } from '@/server/db/schema.js';
import { eq, inArray } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const saved = await db
      .select()
      .from(savedCandidate)
      .where(eq(savedCandidate.recruiterId, session.user.id));

    if (saved.length === 0) return res.json([]);

    const candidateIds = saved.map((s) => s.candidateId);

    const [candidates, statsRows] = await Promise.all([
      db.select({
        id: user.id, name: user.name, university: user.university,
        major: user.major, graduationYear: user.graduationYear,
        bio: user.bio, githubUsername: user.githubUsername,
        leetcodeUsername: user.leetcodeUsername, codeforcesUsername: user.codeforcesUsername,
        linkedinUrl: user.linkedinUrl, websiteUrl: user.websiteUrl,
      }).from(user).where(inArray(user.id, candidateIds)),
      db.select().from(codingStats).where(inArray(codingStats.userId, candidateIds)),
    ]);

    const statsMap = Object.fromEntries(statsRows.map((s) => [s.userId, s]));
    const savedMap = Object.fromEntries(saved.map((s) => [s.candidateId, { id: s.id, label: s.label, savedAt: s.createdAt }]));

    const result = candidates.map((c) => ({
      ...c,
      stats: statsMap[c.id] || null,
      savedInfo: savedMap[c.id],
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch saved candidates', message: String(error) });
  }
}
