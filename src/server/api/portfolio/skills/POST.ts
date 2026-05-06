import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { studentSkill } from '@/server/db/schema.js';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });
    const { skill, level = 'intermediate' } = req.body;
    if (!skill) return res.status(400).json({ error: 'skill is required' });
    const id = randomUUID();
    await db.insert(studentSkill).values({ id, userId: session.user.id, skill, level });
    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add skill', message: String(error) });
  }
}
