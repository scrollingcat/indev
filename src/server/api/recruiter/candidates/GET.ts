/**
 * GET /api/recruiter/candidates
 * Search & browse public student profiles with rich filters.
 *
 * Query params:
 *   q            – full-text search (name, university, major, bio)
 *   university   – partial match
 *   major        – partial match
 *   gradYear     – exact graduation year
 *   skills       – comma-separated skill names (student must have ALL of them)
 *   minLeetcode  – minimum leetcode solved
 *   maxLeetcode  – maximum leetcode solved
 *   minCfRating  – minimum codeforces rating
 *   maxCfRating  – maximum codeforces rating
 *   minGithubRepos – minimum github repos
 *   minGithubStars – minimum github stars
 *   hasGithub    – 'true' → must have github username
 *   hasLeetcode  – 'true' → must have leetcode username
 *   hasCodeforces– 'true' → must have codeforces username
 *   sortBy       – 'leetcode' | 'codeforces' | 'github' | 'name' | 'recent'
 *   page, limit
 */
import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth.js';
import { db } from '@/server/db/client.js';
import { user, codingStats, savedCandidate, studentSkill } from '@/server/db/schema.js';
import { eq, and, like, or, inArray, isNotNull } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: req.headers as any });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });

    const {
      q, university, major, gradYear,
      skills: skillsParam,
      minLeetcode, maxLeetcode,
      minCfRating, maxCfRating,
      minGithubRepos, minGithubStars,
      hasGithub, hasLeetcode, hasCodeforces,
      sortBy = 'recent',
      page = '1', limit = '30',
    } = req.query as Record<string, string>;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit) || 30);
    const offset = (pageNum - 1) * limitNum;

    // ── Base user conditions ──────────────────────────────────────────────────
    const conditions: any[] = [
      eq(user.role, 'student'),
      eq(user.isPublic, true),
    ];

    if (q) {
      conditions.push(
        or(
          like(user.name, `%${q}%`),
          like(user.university, `%${q}%`),
          like(user.major, `%${q}%`),
          like(user.bio, `%${q}%`)
        )
      );
    }
    if (university) conditions.push(like(user.university, `%${university}%`));
    if (major) conditions.push(like(user.major, `%${major}%`));
    if (gradYear) conditions.push(eq(user.graduationYear, parseInt(gradYear)));
    if (hasGithub === 'true') conditions.push(isNotNull(user.githubUsername));
    if (hasLeetcode === 'true') conditions.push(isNotNull(user.leetcodeUsername));
    if (hasCodeforces === 'true') conditions.push(isNotNull(user.codeforcesUsername));

    // ── Fetch students ────────────────────────────────────────────────────────
    const students = await db
      .select({
        id: user.id,
        name: user.name,
        university: user.university,
        major: user.major,
        graduationYear: user.graduationYear,
        bio: user.bio,
        githubUsername: user.githubUsername,
        leetcodeUsername: user.leetcodeUsername,
        codeforcesUsername: user.codeforcesUsername,
        linkedinUrl: user.linkedinUrl,
        websiteUrl: user.websiteUrl,
        createdAt: user.createdAt,
      })
      .from(user)
      .where(and(...conditions))
      .limit(500) // fetch more, filter in memory for stats/skills
      .offset(0);

    if (students.length === 0) {
      return res.json({ candidates: [], total: 0, page: pageNum });
    }

    const studentIds = students.map((s) => s.id);

    // ── Fetch stats, skills, saved status in parallel ─────────────────────────
    const [statsRows, skillRows, savedRows] = await Promise.all([
      db.select().from(codingStats).where(inArray(codingStats.userId, studentIds)),
      db.select().from(studentSkill).where(inArray(studentSkill.userId, studentIds)),
      db.select({ candidateId: savedCandidate.candidateId, label: savedCandidate.label })
        .from(savedCandidate)
        .where(
          and(
            eq(savedCandidate.recruiterId, session.user.id),
            inArray(savedCandidate.candidateId, studentIds)
          )
        ),
    ]);

    const statsMap = Object.fromEntries(statsRows.map((s) => [s.userId, s]));
    const savedMap = Object.fromEntries(savedRows.map((s) => [s.candidateId, s.label]));

    // Group skills by userId
    const skillsMap: Record<string, { skill: string; level: string }[]> = {};
    for (const row of skillRows) {
      if (!skillsMap[row.userId]) skillsMap[row.userId] = [];
      skillsMap[row.userId].push({ skill: row.skill, level: row.level ?? 'intermediate' });
    }

    // ── Build candidate objects ───────────────────────────────────────────────
    let candidates = students.map((s) => ({
      ...s,
      stats: statsMap[s.id] || null,
      skills: skillsMap[s.id] || [],
      savedLabel: savedMap[s.id] ?? null,
    }));

    // ── Apply in-memory filters ───────────────────────────────────────────────

    // Skills filter — student must have ALL requested skills (case-insensitive)
    if (skillsParam) {
      const required = skillsParam.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
      if (required.length > 0) {
        candidates = candidates.filter((c) => {
          const studentSkills = c.skills.map((sk) => sk.skill.toLowerCase());
          return required.every((r) => studentSkills.some((sk) => sk.includes(r)));
        });
      }
    }

    // Stats filters
    if (minLeetcode) candidates = candidates.filter((c) => (c.stats?.leetcodeSolved ?? 0) >= parseInt(minLeetcode));
    if (maxLeetcode) candidates = candidates.filter((c) => (c.stats?.leetcodeSolved ?? 0) <= parseInt(maxLeetcode));
    if (minCfRating) candidates = candidates.filter((c) => (c.stats?.codeforcesRating ?? 0) >= parseInt(minCfRating));
    if (maxCfRating) candidates = candidates.filter((c) => (c.stats?.codeforcesRating ?? 0) <= parseInt(maxCfRating));
    if (minGithubRepos) candidates = candidates.filter((c) => (c.stats?.githubRepos ?? 0) >= parseInt(minGithubRepos));
    if (minGithubStars) candidates = candidates.filter((c) => (c.stats?.githubStars ?? 0) >= parseInt(minGithubStars));

    // ── Sort ──────────────────────────────────────────────────────────────────
    switch (sortBy) {
      case 'leetcode':
        candidates.sort((a, b) => (b.stats?.leetcodeSolved ?? 0) - (a.stats?.leetcodeSolved ?? 0));
        break;
      case 'codeforces':
        candidates.sort((a, b) => (b.stats?.codeforcesRating ?? 0) - (a.stats?.codeforcesRating ?? 0));
        break;
      case 'github':
        candidates.sort((a, b) => (b.stats?.githubRepos ?? 0) - (a.stats?.githubRepos ?? 0));
        break;
      case 'name':
        candidates.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'recent':
      default:
        candidates.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    const total = candidates.length;
    const paginated = candidates.slice(offset, offset + limitNum);

    res.json({ candidates: paginated, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch candidates', message: String(error) });
  }
}
