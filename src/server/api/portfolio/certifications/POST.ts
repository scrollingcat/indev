import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { certification } from '@/server/db/schema.js';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { title, issuer, issueDate, expiryDate, credentialId, credentialUrl, skills } = req.body;
    if (!title || !issuer) return res.status(400).json({ error: 'title and issuer are required' });

    const id = randomUUID();
    await db.insert(certification).values({
      id, userId: session.user.id,
      title, issuer, issueDate, expiryDate, credentialId, credentialUrl,
      skills: Array.isArray(skills) ? skills : [],
    });

    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create certification', message: String(error) });
  }
}
