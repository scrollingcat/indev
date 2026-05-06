import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { education } from '@/server/db/schema.js';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { institution, degree, field, startYear, endYear, gpa, description } = req.body;
    if (!institution || !degree) return res.status(400).json({ error: 'institution and degree are required' });

    const id = randomUUID();
    await db.insert(education).values({
      id, userId: session.user.id,
      institution, degree, field,
      startYear: startYear ? Number(startYear) : null,
      endYear: endYear ? Number(endYear) : null,
      gpa, description,
    });

    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create education', message: String(error) });
  }
}
