import { BrandingHero } from './BrandingHero';
import { BrandingHeroBackground } from './BrandingHeroBackground';
import { BrandingCases } from './BrandingCases';
import { ProcessIcon } from './ProcessIcon';
import { BrandingScrollText } from './BrandingScrollText';
import { AnchorLink } from '@/components/navigation/AnchorLink';
import { Faq } from '@/features/home/Faq';
import { CreativeHeading } from '@/features/creative/CreativeHeading';
import c from '@/features/creative/Creative.module.scss';
import s from './Branding.module.scss';
import { modules, process, faq } from './data';

export function BrandingPage() {
  return (
    <div className={s.page}>
      <section className={s.hero}>
        <BrandingHeroBackground />
        <nav className={s.crumbs} aria-label="Навігаційний шлях">
          <AnchorLink href="/#creative-services">Наші послуги</AnchorLink>
          <span>/</span>
          <span aria-current="page">Брендинг</span>
        </nav>
        <BrandingHero />
      </section>
      <BrandingCases />
      <section className={s.possibilities} aria-labelledby="branding-possibilities-heading">
        <h2 id="branding-possibilities-heading">
          Що можемо
          <br />
          створити та як
        </h2>
        <div className={s.possibilitiesBody}>
          <p className={s.possibilitiesLabel}>
            МОЖЛИВОСТІ
            <br />
            ТА ПІДХІД
          </p>
          <BrandingScrollText paragraphs={[
            'Бренд — це враження, яке залишається після взаємодії з вашим бізнесом. Ми допомагаємо зробити його впізнаваним і зрозумілим: від першого знайомства до щоденного користування продуктом.',
            'Розробляємо назву, логотип, фірмовий стиль, голос бренду, брендбук, макети та дизайн мерчу. Поєднуємо їх у цілісну систему, яка передає характер вашого бізнесу й працює на сайті, у соцмережах, презентаціях та друкованих матеріалах.',
          ]} />
        </div>
      </section>
      <section className={c.section}>
        <CreativeHeading
          label="Що створюємо"
          title="Що формує ваш бренд"
          description="Назва, комунікація й візуальний стиль спираються на одну погоджену ідею."
        />
        <div className={s.modules}>
          {modules.map((item, i) => (
            <article key={item.title}>
              <div className={s.moduleTop}>
                <span>0{i + 1}</span>
                <span aria-hidden="true" className={s.symbol}>
                  {i === 0 ? (
                    <img src="/media/branding/naming-aa.svg" alt="" width="88" height="60" />
                  ) : (
                    item.symbol
                  )}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className={s.result}>
                <small>РЕЗУЛЬТАТ</small>
                <p>{item.result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={s.darkSection}>
        <h2 className={s.processHeading}>
          <span>Як ми створюємо</span>
          <br />
          бренди, що зростають
        </h2>
        <div className={s.process}>
          {process.map(({ title, items }, i) => (
            <article key={title}>
              <div className={s.processTop}>
                <span className={s.processNumber}>0{i + 1}</span>
                <ProcessIcon index={i} />
              </div>
              <div className={s.processContent}>
                <h3>{title}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m10 8 4 4-4 4" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={`${s.softSection} ${s.situationsSection}`}>
        <div className={s.situationsIntro}>
          <p className={c.eyebrow}>Коли звертатися</p>
          <h2>Створюєте новий бренд чи розвиваєте наявний?</h2>
          <p className={s.situationsDescription}>
            Почнемо з того, що вже є та що потрібно змінити. Визначимо склад роботи під вашу задачу.
          </p>
        </div>
        <div className={s.situations}>
          {[
            [
              'Запускаємо новий бізнес або продукт',
              'Визначимо назву, характер комунікації та візуальне оформлення для запуску.',
            ],
            [
              'Оновлюємо бренд',
              'З’ясуємо, які елементи вже впізнають клієнти, що варто зберегти та що змінити.',
            ],
            [
              'Потрібна окрема частина',
              'Доповнимо наявний бренд правилами комунікації, графікою, шаблонами або цілісним стилем.',
            ],
          ].map(([title, text], i) => (
            <article key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={s.estimate}>
        <p className={c.eyebrow}>Вартість і строки</p>
        <h2>
          Вартість залежить
          <br />
          від складу роботи
        </h2>
        <p>
          Визначимо, що вже є у вашого бренду, які елементи потрібно створити та де вони будуть
          використовуватися. До старту погодимо результати, етапи, строки, кількість концепцій і
          раундів доопрацювання.
        </p>
        <div className={s.factors}>
          <span>Потрібні модулі</span>
          <span>Мови й ринки</span>
          <span>Носії та шаблони</span>
          <span>Глибина підготовки</span>
        </div>
        <AnchorLink href="#contact" className={c.darkButton}>
          Отримати пропозицію
        </AnchorLink>
      </section>
      <section className={c.section}>
        <CreativeHeading
          label="Наступний крок"
          title="Продовжимо бренд у цифровому середовищі"
          description="Застосуємо погоджений стиль на сайті, у сервісі чи застосунку. Дизайн і розробку узгоджуємо окремо — зі своїм складом робіт, строками та вартістю."
        />
        <div className={s.related}>
          <AnchorLink href="/web-development">
            <span>Створення сайтів</span>
          </AnchorLink>
          <AnchorLink href="/development">
            <span>Індивідуальна розробка</span>
          </AnchorLink>
        </div>
      </section>
      <Faq items={faq.map(([question, answer]) => ({ question, answer }))} />
    </div>
  );
}
