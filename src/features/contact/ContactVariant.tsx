'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function ContactFormHeading() {
  const pathname = usePathname();
  return (
    <h3>{pathname === '/development' ? 'Обговорімо вашу розробку' : 'Обговорімо ваш сайт'}</h3>
  );
}

export function ContactVariant({
  children,
  branding,
}: {
  children: ReactNode;
  branding: ReactNode;
}) {
  return usePathname() === '/branding' ? branding : children;
}
