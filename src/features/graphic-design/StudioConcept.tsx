import { BrandLogo } from '@/components/ui/BrandLogo';
import s from './StudioConcept.module.scss';

function ConceptPost() {
  return (
    <div className={s.post}>
      <div className={s.brand} aria-label="SafeNet Developers">
        <BrandLogo />
      </div>
      <p className={s.postTitle}>
        Дизайн
        <br />
        для ваших
        <br />
        <em>матеріалів.</em>
      </p>
      <div className={s.formats}>
        <span>Соцмережі</span>
        <span>Реклама</span>
        <span>Презентації</span>
        <span>Друк</span>
      </div>
      <div className={s.postFooter}>
        <span>
          Окрема задача
          <br />
          або регулярна підтримка
        </span>
        <span>safenet-developers.com</span>
      </div>
    </div>
  );
}
function ConceptSlide({ process = false }: { process?: boolean }) {
  return (
    <div className={`${s.slide} ${process ? s.processSlide : ''}`}>
      <div className={s.slideTop}>
        <span>SafeNet Developers</span>
        <span>{process ? '03' : '02'}</span>
      </div>
      <p className={s.slideTitle}>
        {process ? 'Як починаємо роботу' : 'Що потрібно вашій команді?'}
      </p>
      {process ? (
        <ol className={s.flow}>
          <li>
            <span>01</span>
            <strong>Задача</strong>
            <p>Аудиторія, матеріали та майданчики</p>
          </li>
          <li>
            <span>02</span>
            <strong>Напрям</strong>
            <p>Ключовий макет і погодження</p>
          </li>
          <li>
            <span>03</span>
            <strong>Формати</strong>
            <p>Адаптації та готові файли</p>
          </li>
        </ol>
      ) : (
        <div className={s.table}>
          <div>
            <strong>Для комунікації</strong>
            <span>Дописи · Stories · обкладинки</span>
          </div>
          <div>
            <strong>Для пропозиції</strong>
            <span>Креативи · банери · презентації</span>
          </div>
          <div>
            <strong>Для друку</strong>
            <span>Візитки · буклети · меню</span>
          </div>
        </div>
      )}
      <p className={s.slideFooter}>
        {process
          ? 'Обсяг, строки, вартість і правки погоджуємо до старту.'
          : 'Обираємо формати під задачу, а не навпаки.'}
      </p>
    </div>
  );
}
export function StudioConcept({ hero = false }: { hero?: boolean }) {
  if (hero)
    return (
      <figure className={s.heroPreview}>
        <ConceptPost />
        <figcaption>Концепт студії · допис про послугу</figcaption>
      </figure>
    );
  return (
    <div className={s.spread}>
      <figure>
        <ConceptPost />
        <figcaption>Допис · послуга та формати</figcaption>
      </figure>
      <div className={s.slides}>
        <figure>
          <ConceptSlide />
          <figcaption>Слайд · матеріали за задачами</figcaption>
        </figure>
        <figure>
          <ConceptSlide process />
          <figcaption>Слайд · порядок співпраці</figcaption>
        </figure>
      </div>
    </div>
  );
}
