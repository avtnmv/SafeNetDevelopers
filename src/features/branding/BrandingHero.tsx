import { AnchorLink } from '@/components/navigation/AnchorLink';
import c from '@/features/creative/Creative.module.scss';
import s from './BrandingHero.module.scss';

const badges = [
  'Типографіка', 'Колірна палітра', 'Логотипи', 'Голос бренду',
  'Візуальна айдентика', 'Гайдлайни', 'Дослідження', 'Позиціювання',
];

function BadgeIcon({ index }: { index: number }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {index === 0 && <><path d="M4 4h24v24H4zM11 22l5-13 5 13M13 18h6" />{[[4,4],[28,4],[4,28],[28,28]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="currentColor" />)}</>}
      {index === 1 && <><circle cx="12" cy="12" r="8" /><circle cx="21" cy="13" r="8" /><circle cx="16" cy="22" r="8" /></>}
      {index === 2 && <><path d="m16 2 7 4v8l-7 4-7-4V6l7-4Zm-7 4 7 4 7-4M16 10v8M9 14l-7 4v8l7 4 7-4v-8M2 18l7 4 7-4M9 22v8M23 14l7 4v8l-7 4-7-4M16 18l7 4 7-4M23 22v8" /></>}
      {index === 3 && <><circle cx="14" cy="14" r="11" /><path d="m22 22 7 7M8 10h12M8 14h12M8 18h8" /></>}
      {index === 4 && <><path d="M2 16h28M4 10q12 10 24 0M7 6q9 10 18 0M12 3q4 7 8 0M4 22q12-10 24 0M7 26q9-10 18 0M12 29q4-7 8 0" /></>}
      {index === 5 && <><path d="M16 7C12 3 6 3 2 5v22c5-2 10-2 14 1 4-3 9-3 14-1V5c-4-2-10-2-14 2v21M6 10h6M6 15h6M20 10h6M20 15h6" /></>}
      {index === 6 && <><circle cx="8" cy="8" r="5" /><path d="m23 3 6 10H17L23 3ZM3 20h10v10H3" /><circle cx="23" cy="23" r="5" /><path d="m27 27 4 4" /></>}
      {index === 7 && <><circle cx="16" cy="16" r="9" /><path d="M16 3v9M16 20v9M3 16h9M20 16h9M2 8V2h6M24 2h6v6M30 24v6h-6M8 30H2v-6" /></>}
    </svg>
  );
}

export function BrandingHero() {
  return (
    <div className={s.stage}>
      <div className={s.center}>
        <h1>Брендинг, який привертає увагу та <span>запам'ятовується</span></h1>
        <div className={s.actions}>
          <AnchorLink href="#contact" className={c.lightButton}>Обговорити брендинг</AnchorLink>
          <AnchorLink href="#branding-work" className={s.secondary}>Переглянути роботи</AnchorLink>
        </div>
      </div>
      <ul className={s.badges} aria-label="Напрями брендингу">
        {badges.map((label, index) => (
          <li key={label}><BadgeIcon index={index} /><span>{label}</span></li>
        ))}
      </ul>
    </div>
  );
}
