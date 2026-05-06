import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { achievement } from '@/server/db/schema.js';
import { eq, desc } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const items = await db.select().from(achievement)
      .where(eq(achievement.userId, session.user.id))
      .orderBy(desc(achievement.createdAt));

    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch achievements', message: String(error) });
  }
}
