import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { project } from '@/server/db/schema.js';
import { randomUUID } from 'crypto';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const { title, description, techStack, liveUrl, githubUrl, imageUrl, type, featured } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });

    const id = randomUUID();
    await db.insert(project).values({
      id, userId: session.user.id,
      title, description,
      techStack: Array.isArray(techStack) ? techStack : [],
      liveUrl, githubUrl, imageUrl,
      type: type || 'web',
      featured: Boolean(featured),
    });

    res.status(201).json({ id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project', message: String(error) });
  }
}
