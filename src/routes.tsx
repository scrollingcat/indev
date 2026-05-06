import { RouteObject } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import HomePage from './pages/index';
import { ProtectedRoute } from '@/lib/auth/auth-client';
import DashboardLayout from '@/layouts/DashboardLayout';
import RecruiterLayout from '@/layouts/RecruiterLayout';
import Spinner from '@/components/Spinner';

const isDevelopment = import.meta.env.MODE === 'development';
const NotFoundPage = isDevelopment
  ? lazy(() => import('../dev-tools/src/PageNotFound'))
  : lazy(() => import('./pages/_404'));

// Public marketing
const ForRecruitersPage = lazy(() => import('./pages/for-recruiters'));
const ForStudentsPage = lazy(() => import('./pages/for-students'));
const AboutPage = lazy(() => import('./pages/about'));
const PublicProfilePage = lazy(() => import('./pages/profile/[username]'));

// Auth
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const SignupPage = lazy(() => import('./pages/auth/SignupPage'));

// Student Dashboard
const DashboardOverview = lazy(() => import('./pages/dashboard/index'));
const AchievementsPage = lazy(() => import('./pages/dashboard/achievements'));
const CertificationsPage = lazy(() => import('./pages/dashboard/certifications'));
const StatsPage = lazy(() => import('./pages/dashboard/stats'));
const ProjectsPage = lazy(() => import('./pages/dashboard/projects'));
const EducationPage = lazy(() => import('./pages/dashboard/education'));
const ProfilePage = lazy(() => import('./pages/dashboard/profile'));

// Recruiter Dashboard
const RecruiterOverview = lazy(() => import('./pages/recruiter/index'));
const CandidateSearchPage = lazy(() => import('./pages/recruiter/search'));
const SavedCandidatesPage = lazy(() => import('./pages/recruiter/saved'));
const CandidateProfilePage = lazy(() => import('./pages/recruiter/candidate'));

const Fallback = () => (
  <div className="flex justify-center items-center h-64">
    <Spinner />
  </div>
);

function DashboardWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}

function RecruiterWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <RecruiterLayout>{children}</RecruiterLayout>
    </ProtectedRoute>
  );
}

export const routes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  {
    path: '/for-recruiters',
    element: <Suspense fallback={<Fallback />}><ForRecruitersPage /></Suspense>,
  },
  {
    path: '/for-students',
    element: <Suspense fallback={<Fallback />}><ForStudentsPage /></Suspense>,
  },
  {
    path: '/about',
    element: <Suspense fallback={<Fallback />}><AboutPage /></Suspense>,
  },
  {
    path: '/u/:username',
    element: <Suspense fallback={<Fallback />}><PublicProfilePage /></Suspense>,
  },
  {
    path: '/login',
    element: <Suspense fallback={<Fallback />}><LoginPage /></Suspense>,
  },
  {
    path: '/signup',
    element: <Suspense fallback={<Fallback />}><SignupPage /></Suspense>,
  },

  // ── Student Dashboard ──────────────────────────────────────────────────────
  {
    path: '/dashboard',
    element: <DashboardWrapper><Suspense fallback={<Fallback />}><DashboardOverview /></Suspense></DashboardWrapper>,
  },
  {
    path: '/dashboard/achievements',
    element: <DashboardWrapper><Suspense fallback={<Fallback />}><AchievementsPage /></Suspense></DashboardWrapper>,
  },
  {
    path: '/dashboard/certifications',
    element: <DashboardWrapper><Suspense fallback={<Fallback />}><CertificationsPage /></Suspense></DashboardWrapper>,
  },
  {
    path: '/dashboard/stats',
    element: <DashboardWrapper><Suspense fallback={<Fallback />}><StatsPage /></Suspense></DashboardWrapper>,
  },
  {
    path: '/dashboard/projects',
    element: <DashboardWrapper><Suspense fallback={<Fallback />}><ProjectsPage /></Suspense></DashboardWrapper>,
  },
  {
    path: '/dashboard/education',
    element: <DashboardWrapper><Suspense fallback={<Fallback />}><EducationPage /></Suspense></DashboardWrapper>,
  },
  {
    path: '/dashboard/profile',
    element: <DashboardWrapper><Suspense fallback={<Fallback />}><ProfilePage /></Suspense></DashboardWrapper>,
  },

  // ── Recruiter Dashboard ────────────────────────────────────────────────────
  {
    path: '/recruiter',
    element: <RecruiterWrapper><Suspense fallback={<Fallback />}><RecruiterOverview /></Suspense></RecruiterWrapper>,
  },
  {
    path: '/recruiter/search',
    element: <RecruiterWrapper><Suspense fallback={<Fallback />}><CandidateSearchPage /></Suspense></RecruiterWrapper>,
  },
  {
    path: '/recruiter/saved',
    element: <RecruiterWrapper><Suspense fallback={<Fallback />}><SavedCandidatesPage /></Suspense></RecruiterWrapper>,
  },
  {
    path: '/recruiter/candidate/:candidateId',
    element: <RecruiterWrapper><Suspense fallback={<Fallback />}><CandidateProfilePage /></Suspense></RecruiterWrapper>,
  },

  { path: '*', element: <NotFoundPage /> },
];


