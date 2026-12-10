import { preload } from 'react-dom';
import { assets } from '@/lib/content';
import { IntroVideo } from './IntroVideo';
import { ActionLink } from '@/components/ui/ActionLink';
import { HeroVideo } from './HeroVideo';
import s from './Hero.module.scss';
export function Hero() {
  preload('/media/hero-poster-v2.webp', { as: 'image', fetchPriority: 'high' });
  return (
    <section className={s.hero} aria-label="SafeNet Developers — цифрова студія">
      <div className={s.media} aria-hidden="true">
        <HeroVideo src={assets.heroVideo} className={s.background} priority />
      </div>
      <div className={s.top}>
        <h1 className={s.wordmark}>
          Розробка сайтів
          <br />
          <span>
            від команди, яка
            <br />
            захищає бізнес
          </span>
        </h1>
        <ul className={s.services}>
          <li>Структура та дизайн під вашу задачу</li>
          <li>Аналітика та інтеграції</li>
          <li>Перевірка безпеки + звіт</li>
          <li>Домен, сайт і доступи — ваші</li>
        </ul>
      </div>
      <div className={s.crosses} aria-hidden="true">
        <span>+</span>
        <span>+</span>
        <span>+</span>
        <span>+</span>
      </div>
      <div className={s.bottom}>
        <div className={s.copy}>
          <p className={s.description}>
            Починаємо з вашої задачі та аудиторії.{' '}
            <span>
              Продумуємо структуру й тексти, створюємо дизайн, розробляємо сайт і перевіряємо
              безпеку. Готуємо його до реклами, пошуку та подальшого розвитку.
            </span>
          </p>
          <div className={s.actions}>
            <ActionLink href="#contact">Обговорити проєкт</ActionLink>
            <ActionLink href="#projects" secondary>
              Дивитися кейси
            </ActionLink>
          </div>
        </div>
        <IntroVideo />
      </div>
    </section>
  );
}
