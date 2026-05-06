import type { ReactNode } from 'react';

export default function AiroErrorBoundary({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
