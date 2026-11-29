'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function ContactFormHeading() {
  const pathname = usePathname();
  return (
    <h3>
      {pathname === '/development'
        ? 'Обговоримо вашу розробку за 15 хвилин'
        : 'Розрахуємо ваш сайт за 15 хвилин'}
    </h3>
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
