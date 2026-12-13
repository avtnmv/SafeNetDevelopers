'use client';
import type { ReactNode } from 'react';
import { AnchorLink } from '@/components/navigation/AnchorLink';
export function ProductionContactLink({
  children,
  plan = 'content-help',
  className,
}: {
  children: ReactNode;
  plan?: string;
  className?: string;
}) {
  return (
    <AnchorLink
      href="#contact"
      className={className}
      beforeNavigate={() => {
        document.dispatchEvent(new CustomEvent('site:plan', { detail: plan }));
      }}
    >
      {children}
    </AnchorLink>
  );
}
