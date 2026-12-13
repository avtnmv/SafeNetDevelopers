import type { CSSProperties } from 'react';
import s from './ServiceMotion.module.scss';

export type ServiceBadgeIcon =
  'frame' | 'play' | 'sound' | 'type' | 'slides' | 'spark' | 'instagram' | 'growth';
const paths: Record<ServiceBadgeIcon, string> = {
  frame: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 8h8v8H8z',
  play: 'M8 5v14l11-7L8 5Z',
  sound: 'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4',
  type: 'M4 5h16M12 5v14M8 19h8M4 8V5M20 8V5',
  slides: 'M3 4h18v13H3zM12 17v4M8 21h8M7 9h6M7 12h10',
  spark: 'm12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3Z',
  instagram:
    'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17.5 6.5h.01',
  growth: 'm3 17 6-6 4 4 8-10M15 5h6v6',
};

export function ServiceIcon({ icon }: { icon: ServiceBadgeIcon }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[icon]} />
    </svg>
  );
}

export function ServiceBadges({ items }: { items: { label: string; icon: ServiceBadgeIcon }[] }) {
  return (
    <ul className={s.badges} aria-label="Формати роботи">
      {items.map(({ label, icon }, i) => (
        <li key={label} style={{ '--badge-delay': `${500 + i * 180}ms` } as CSSProperties}>
          <ServiceIcon icon={icon} />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
