import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { achievement } from '@/server/db/schema.js';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { title, type, position, organizer, description, date, proofUrl, teamSize } = req.body;
    if (!title || !type) return res.status(400).json({ error: 'title and type are required' });

    const id = randomUUID();
    await db.insert(achievement).values({
      id, userId: session.user.id,
      title, type, position, organizer, description, date, proofUrl,
      teamSize: teamSize ? Number(teamSize) : null,
    });

    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create achievement', message: String(error) });
  }
}
