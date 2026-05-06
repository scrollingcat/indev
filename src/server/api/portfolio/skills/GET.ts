import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { studentSkill } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });
    const skills = await db.select().from(studentSkill).where(eq(studentSkill.userId, session.user.id));
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch skills', message: String(error) });
  }
}
