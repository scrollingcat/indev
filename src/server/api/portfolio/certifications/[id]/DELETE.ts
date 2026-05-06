import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { certification } from '@/server/db/schema.js';
import { eq, and } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    await db.delete(certification).where(
      and(eq(certification.id, req.params.id), eq(certification.userId, session.user.id))
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete certification', message: String(error) });
  }
}
