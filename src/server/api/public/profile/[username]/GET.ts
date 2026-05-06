/**
 * GET /api/public/profile/:username
 * Fully public — no auth required. Returns a student's public portfolio.
 * Looks up by githubUsername first, then by name slug.
 */
import type { Request, Response } from 'express';
import { db } from '@/server/db/client.js';
import {
  user, codingStats, achievement, certification, project,
  education, studentSkill,
} from '@/server/db/schema.js';
import { eq, and, or } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const { username } = req.params;

    // Match by githubUsername (primary) or name-slug fallback
    const [candidate] = await db
      .select()
      .from(user)
      .where(
        and(
          eq(user.isPublic, true),
          or(
            eq(user.githubUsername, username),
            eq(user.name, username.replace(/-/g, ' ')),
          ),
        ),
      )
      .limit(1);

    if (!candidate) {
      return res.status(404).json({ error: 'Profile not found or set to private' });
    }

    const [stats, achievements, certifications, projects, educations, skills] =
      await Promise.all([
        db.select().from(codingStats).where(eq(codingStats.userId, candidate.id)),
        db.select().from(achievement).where(eq(achievement.userId, candidate.id)),
        db.select().from(certification).where(eq(certification.userId, candidate.id)),
        db.select().from(project).where(eq(project.userId, candidate.id)),
        db.select().from(education).where(eq(education.userId, candidate.id)),
        db.select().from(studentSkill).where(eq(studentSkill.userId, candidate.id)),
      ]);

    // Never expose email
    const { email, ...publicProfile } = candidate;

    res.json({
      profile: publicProfile,
      stats: stats[0] || null,
      achievements,
      certifications,
      projects,
      education: educations,
      skills,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile', message: String(error) });
  }
}
