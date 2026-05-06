import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { codingStats } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const {
      githubStars, githubRepos, githubFollowers, githubContributions,
      leetcodeSolved, leetcodeEasy, leetcodeMedium, leetcodeHard, leetcodeRating,
      codeforcesRating, codeforcesMaxRating, codeforcesRank, codeforcesSolved,
    } = req.body;

    const [existing] = await db.select().from(codingStats).where(eq(codingStats.userId, session.user.id));

    const data = {
      githubStars: githubStars ?? 0,
      githubRepos: githubRepos ?? 0,
      githubFollowers: githubFollowers ?? 0,
      githubContributions: githubContributions ?? 0,
      leetcodeSolved: leetcodeSolved ?? 0,
      leetcodeEasy: leetcodeEasy ?? 0,
      leetcodeMedium: leetcodeMedium ?? 0,
      leetcodeHard: leetcodeHard ?? 0,
      leetcodeRating: leetcodeRating ?? 0,
      codeforcesRating: codeforcesRating ?? 0,
      codeforcesMaxRating: codeforcesMaxRating ?? 0,
      codeforcesRank: codeforcesRank ?? null,
      codeforcesSolved: codeforcesSolved ?? 0,
    };

    if (existing) {
      await db.update(codingStats).set(data).where(eq(codingStats.userId, session.user.id));
    } else {
      await db.insert(codingStats).values({ id: randomUUID(), userId: session.user.id, ...data });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update stats', message: String(error) });
  }
}
