import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { user, codingStats } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const [profile] = await db.select().from(user).where(eq(user.id, session.user.id));
    const [stats] = await db.select().from(codingStats).where(eq(codingStats.userId, session.user.id));

    res.json({ profile, stats: stats || null });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile', message: String(error) });
  }
}
