import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { user } from '@/server/db/schema.js';
import { eq } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const {
      name, bio, university, graduationYear, major,
      linkedinUrl, githubUsername, leetcodeUsername,
      codeforcesUsername, websiteUrl, isPublic,
    } = req.body;

    await db.update(user).set({
      name, bio, university, graduationYear, major,
      linkedinUrl, githubUsername, leetcodeUsername,
      codeforcesUsername, websiteUrl, isPublic,
    }).where(eq(user.id, session.user.id));

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile', message: String(error) });
  }
}
