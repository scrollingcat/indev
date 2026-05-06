// Type-safe navigation paths — kept separate from routes.tsx to avoid
// breaking Vite Fast Refresh (routes.tsx must only export the routes array).
export type Path =
  | '/'
  | '/login'
  | '/signup'
  | '/dashboard'
  | '/dashboard/achievements'
  | '/dashboard/certifications'
  | '/dashboard/stats'
  | '/dashboard/projects'
  | '/dashboard/education'
  | '/dashboard/profile'
  | '/recruiter'
  | '/recruiter/search'
  | '/recruiter/saved';

export type Params = Record<string, string | undefined>;
