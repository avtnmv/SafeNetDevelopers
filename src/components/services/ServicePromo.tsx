import { AnchorLink } from '@/components/navigation/AnchorLink';
import c from '@/features/creative/Creative.module.scss';
import s from './ServicePromo.module.scss';

type Props = { id: string; title: string; description?: string; href: string; buttonLabel: string };

export function ServicePromo({ id, title, description, href, buttonLabel }: Props) {
  return (
    <section className={s.related} aria-labelledby={id}>
      <div className={s.relatedArt} aria-hidden="true">
        <div className={s.typeCard}>Aa</div>
        <div className={s.shapeCard}>
          <svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="2" />
            <path
              d="M60 12C60 46 46 60 12 60C46 60 60 74 60 108C60 74 74 60 108 60C74 60 60 46 60 12Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
      <div className={s.relatedContent}>
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
        <AnchorLink href={href} className={c.lightButton}>
          {buttonLabel}
        </AnchorLink>
      </div>
    </section>
  );
}
