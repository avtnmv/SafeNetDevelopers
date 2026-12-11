import { preload } from 'react-dom';
import { HeroVideo } from '@/features/home/HeroVideo';
import { assets } from '@/lib/content';
import { CreativeHeroSurface, CreativeTypedTitle } from './CreativeHeroMotion';
import { AnchorLink } from '@/components/navigation/AnchorLink';
import s from './Creative.module.scss';

export function CreativeHero() {
  preload('/media/hero-poster-v2.webp', { as: 'image', fetchPriority: 'high' });
  return (
    <>
      <CreativeHeroSurface>
        <div className={s.heroMedia} aria-hidden="true">
          <HeroVideo src={assets.heroVideo} className={s.video} priority />
        </div>
        <div className={s.heroContent}>
          <p className={s.heroLabel}>SafeNet Developers / Цифрова студія</p>
          <CreativeTypedTitle />
          <div className={s.heroBottom}>
            <p>
              Допомагаємо бізнесу впевнено стартувати, зростати та вирізнятися завдяки дизайну й
              технологіям.
            </p>
            <AnchorLink className={s.lightButton} href="#creative-work">
              Дивитися проєкти
            </AnchorLink>
          </div>
        </div>
        <div className={s.heroMeta}>
          <span>Стратегія. Дизайн. Розробка.</span>
          <span>Україна / Працюємо по всьому світу</span>
        </div>
      </CreativeHeroSurface>
    </>
  );
}
