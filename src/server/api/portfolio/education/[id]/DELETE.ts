import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { education } from '@/server/db/schema.js';
import { eq, and } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    await db.delete(education).where(
      and(eq(education.id, req.params.id), eq(education.userId, session.user.id))
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete education', message: String(error) });
  }
}
