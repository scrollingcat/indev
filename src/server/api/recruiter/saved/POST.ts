/**
 * POST /api/recruiter/saved
 * Save a candidate. Body: { candidateId, label? }
 */
import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { savedCandidate } from '@/server/db/schema.js';
import { eq, and } from 'drizzle-orm';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { candidateId, label = 'shortlisted' } = req.body;
    if (!candidateId) return res.status(400).json({ error: 'candidateId is required' });

    // Upsert — delete existing then insert
    await db.delete(savedCandidate).where(
      and(eq(savedCandidate.recruiterId, session.user.id), eq(savedCandidate.candidateId, candidateId))
    );

    const id = randomUUID();
    await db.insert(savedCandidate).values({
      id, recruiterId: session.user.id, candidateId, label,
    });

    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save candidate', message: String(error) });
  }
}
