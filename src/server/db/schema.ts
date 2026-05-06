import {
  mysqlTable,
  varchar,
  text,
  int,
  boolean,
  timestamp,
  json,
} from 'drizzle-orm/mysql-core';

// ─── BetterAuth required tables ───────────────────────────────────────────────

export const user = mysqlTable('user', {
  id: varchar('id', { length: 36 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  emailVerified: boolean('email_verified').notNull().default(false),
  image: varchar('image', { length: 512 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
  // Custom fields
  role: varchar('role', { length: 20 }).notNull().default('student'), // 'student' | 'recruiter' | 'teacher'
  bio: text('bio'),
  university: varchar('university', { length: 255 }),
  graduationYear: int('graduation_year'),
  major: varchar('major', { length: 255 }),
  linkedinUrl: varchar('linkedin_url', { length: 512 }),
  githubUsername: varchar('github_username', { length: 100 }),
  leetcodeUsername: varchar('leetcode_username', { length: 100 }),
  codeforcesUsername: varchar('codeforces_username', { length: 100 }),
  websiteUrl: varchar('website_url', { length: 512 }),
  isPublic: boolean('is_public').notNull().default(true),
});

export const session = mysqlTable('session', {
  id: varchar('id', { length: 36 }).primaryKey(),
  expiresAt: timestamp('expires_at').notNull(),
  token: varchar('token', { length: 512 }).notNull().unique(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
  ipAddress: varchar('ip_address', { length: 64 }),
  userAgent: varchar('user_agent', { length: 512 }),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
});

export const account = mysqlTable('account', {
  id: varchar('id', { length: 36 }).primaryKey(),
  accountId: varchar('account_id', { length: 255 }).notNull(),
  providerId: varchar('provider_id', { length: 100 }).notNull(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
  scope: varchar('scope', { length: 512 }),
  password: varchar('password', { length: 512 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

export const verification = mysqlTable('verification', {
  id: varchar('id', { length: 36 }).primaryKey(),
  identifier: varchar('identifier', { length: 255 }).notNull(),
  value: varchar('value', { length: 512 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow(),
});

// ─── Portfolio tables ──────────────────────────────────────────────────────────

export const achievement = mysqlTable('achievement', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(), // 'hackathon' | 'award' | 'competition' | 'other'
  position: varchar('position', { length: 100 }), // '1st Place', 'Winner', etc.
  organizer: varchar('organizer', { length: 255 }),
  description: text('description'),
  date: varchar('date', { length: 20 }), // ISO date string
  proofUrl: varchar('proof_url', { length: 512 }),
  teamSize: int('team_size'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const certification = mysqlTable('certification', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  issuer: varchar('issuer', { length: 255 }).notNull(),
  issueDate: varchar('issue_date', { length: 20 }),
  expiryDate: varchar('expiry_date', { length: 20 }),
  credentialId: varchar('credential_id', { length: 255 }),
  credentialUrl: varchar('credential_url', { length: 512 }),
  skills: json('skills').$type<string[]>().default([]),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const project = mysqlTable('project', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  techStack: json('tech_stack').$type<string[]>().default([]),
  liveUrl: varchar('live_url', { length: 512 }),
  githubUrl: varchar('github_url', { length: 512 }),
  imageUrl: varchar('image_url', { length: 512 }),
  type: varchar('type', { length: 50 }).notNull().default('web'), // 'web' | 'mobile' | 'ml' | 'other'
  featured: boolean('featured').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const education = mysqlTable('education', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  institution: varchar('institution', { length: 255 }).notNull(),
  degree: varchar('degree', { length: 255 }).notNull(),
  field: varchar('field', { length: 255 }),
  startYear: int('start_year'),
  endYear: int('end_year'),
  gpa: varchar('gpa', { length: 10 }),
  description: text('description'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const codingStats = mysqlTable('coding_stats', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' })
    .unique(),
  // GitHub
  githubStars: int('github_stars').default(0),
  githubRepos: int('github_repos').default(0),
  githubFollowers: int('github_followers').default(0),
  githubContributions: int('github_contributions').default(0),
  // LeetCode
  leetcodeSolved: int('leetcode_solved').default(0),
  leetcodeEasy: int('leetcode_easy').default(0),
  leetcodeMedium: int('leetcode_medium').default(0),
  leetcodeHard: int('leetcode_hard').default(0),
  leetcodeRating: int('leetcode_rating').default(0),
  // Codeforces
  codeforcesRating: int('codeforces_rating').default(0),
  codeforcesMaxRating: int('codeforces_max_rating').default(0),
  codeforcesRank: varchar('codeforces_rank', { length: 50 }),
  codeforcesSolved: int('codeforces_solved').default(0),
  lastUpdated: timestamp('last_updated').defaultNow(),
});

// ─── Student Skills (explicit skill tags per student) ─────────────────────────

export const studentSkill = mysqlTable('student_skill', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  skill: varchar('skill', { length: 100 }).notNull(),
  level: varchar('level', { length: 20 }).default('intermediate'), // 'beginner' | 'intermediate' | 'advanced' | 'expert'
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// ─── Recruiter tables ─────────────────────────────────────────────────────────

export const savedCandidate = mysqlTable('saved_candidate', {
  id: varchar('id', { length: 36 }).primaryKey(),
  recruiterId: varchar('recruiter_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  candidateId: varchar('candidate_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  label: varchar('label', { length: 100 }), // e.g. 'shortlisted', 'rejected', 'interviewing'
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const recruiterNote = mysqlTable('recruiter_note', {
  id: varchar('id', { length: 36 }).primaryKey(),
  recruiterId: varchar('recruiter_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  candidateId: varchar('candidate_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  content: text('content').notNull(),
  rating: int('rating'), // 1-5 star rating
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

// Types
export type User = typeof user.$inferSelect;
export type NewUser = typeof user.$inferInsert;
export type Achievement = typeof achievement.$inferSelect;
export type NewAchievement = typeof achievement.$inferInsert;
export type Certification = typeof certification.$inferSelect;
export type NewCertification = typeof certification.$inferInsert;
export type Project = typeof project.$inferSelect;
export type NewProject = typeof project.$inferInsert;
export type Education = typeof education.$inferSelect;
export type NewEducation = typeof education.$inferInsert;
export type CodingStats = typeof codingStats.$inferSelect;
export type StudentSkill = typeof studentSkill.$inferSelect;
export type NewStudentSkill = typeof studentSkill.$inferInsert;
