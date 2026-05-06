/**
 * POST /api/recruiter/notes
 * Add a note/evaluation for a candidate.
 * Body: { candidateId, content, rating? }
 */
import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { recruiterNote } from '@/server/db/schema.js';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { candidateId, content, rating } = req.body;
    if (!candidateId || !content) return res.status(400).json({ error: 'candidateId and content are required' });

    const id = randomUUID();
    await db.insert(recruiterNote).values({
      id,
      recruiterId: session.user.id,
      candidateId,
      content,
      rating: rating ? parseInt(rating) : null,
    });

    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add note', message: String(error) });
  }
}
