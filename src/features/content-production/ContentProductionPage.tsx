import type { CSSProperties } from 'react';
import { AnchorLink } from '@/components/navigation/AnchorLink';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import { ServiceHeroBackground } from '@/components/services/ServiceHeroBackground';
import { ServiceBadges, ServiceIcon } from '@/components/services/ServiceBadges';
import { ScrollFillText } from '@/components/services/ScrollFillText';
import { CreativeHeading } from '@/features/creative/CreativeHeading';
import { ContactSection } from '@/features/contact/ContactSection';
import { Faq } from '@/features/home/Faq';
import { ProductionArtwork } from './ProductionArtwork';
import { productionServices, productionProcess, productionFaq } from './data';
import c from '@/features/creative/Creative.module.scss';
import m from '@/components/services/ServiceMotion.module.scss';
import s from './ContentProduction.module.scss';

export function ContentProductionPage() {
  return (
    <div className={s.page}>
      <section className={s.hero} aria-labelledby="production-title">
        <ServiceHeroBackground />
        <nav className={s.crumbs} aria-label="Навігаційний шлях">
          <AnchorLink href="/#creative-services">Наші послуги</AnchorLink>
          <span>/</span>
          <span aria-current="page">Контент-продакшн</span>
        </nav>
        <div className={s.heroGrid}>
          <div className={m.enter}>
            <p className={s.eyebrow}>Контент-продакшн для бізнесу</p>
            <h1 id="production-title">
              Контент, який
              <br />
              хочеться
              <br />
              <span>дивитися.</span>
            </h1>
            <p className={s.lead}>
              Від першої ідеї до останнього кадру. Створюємо відео для соцмереж, реклами та YouTube
              — з характером вашого бренду.
            </p>
            <div className={s.actions}>
              <AnchorLink href="#contact" className={c.lightButton}>
                Обговорити контент <ArrowUpRight />
              </AnchorLink>
              <AnchorLink href="#production-services" className={s.textLink}>
                Що ми створюємо
              </AnchorLink>
            </div>
          </div>
          <div className={m.visual}>
            <ProductionArtwork kind="editor" />
            <ServiceBadges
              items={[
                { label: 'Сценарії', icon: 'type' },
                { label: 'Reels і Shorts', icon: 'play' },
                { label: 'Звук і колір', icon: 'sound' },
              ]}
            />
          </div>
        </div>
        <div className={s.heroFooter}>
          <span>Ідея → сценарій → готовий контент</span>
          <span>Social / Video / Motion</span>
        </div>
      </section>

      <section className={s.intro} aria-labelledby="production-intro">
        <p className={s.eyebrow}>Сенс перед ефектами</p>
        <h2 id="production-intro" data-reveal="fade">
          Не просто кадри.
          <br />
          <span>Ваша історія.</span>
        </h2>
        <div className={s.introBody}>
          <p className={s.eyebrow}>
            Від уваги
            <br />
            до розуміння
          </p>
          <ScrollFillText
            className={s.introText}
            paragraphs={[
              'Людина має зрозуміти ваш бренд, а не просто побачити ролик. Тому ми починаємо з аудиторії, задачі та головної думки — і лише потім обираємо ритм, кадри й ефекти.',
              'Збираємо сценарій, монтаж, звук і графіку в одну історію. Адаптуємо її до платформи: коротко для стрічки, змістовно для YouTube, переконливо для реклами.',
            ]}
          />
        </div>
      </section>

      <section className={s.formats} aria-labelledby="production-formats">
        <header className={s.formatsHeading} data-reveal="fade">
          <h2 id="production-formats">
            Одна історія.
            <br />
            Різні екрани.
          </h2>
          <p>Візуальні приклади форматів</p>
        </header>
        <div className={s.formatGrid}>
          {(
            [
              [
                'shorts',
                'Коротко. Влучно. У стрічці.',
                'Вертикальні ролики з чітким початком, субтитрами та ритмом під вашу історію.',
              ],
              [
                'long',
                'Є простір для змісту.',
                'Розмови, інтерв’ю й довгі відео зі структурою, яка допомагає тримати думку.',
              ],
              [
                'motion',
                'Ідеї, що набувають руху.',
                'Рекламні подачі й моушн-графіка, які пояснюють продукт та підкреслюють головне.',
              ],
            ] as const
          ).map(([kind, title, text], i) => (
            <article
              key={kind}
              data-reveal="card"
              style={{ '--reveal-delay': `${i * 100}ms` } as CSSProperties}
            >
              <ProductionArtwork kind={kind} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.services} id="production-services" tabIndex={-1} data-anchor-target>
        <CreativeHeading
          label="Що створюємо"
          title="Усе для вашого контенту."
          description="Окремий ролик, серія чи повний цикл. Збираємо потрібний склад роботи під ваші канали й задачі."
        />
        <div className={s.serviceGrid}>
          {productionServices.map((item, i) => (
            <article
              key={item.title}
              data-reveal="card"
              style={{ '--reveal-delay': `${(i % 2) * 100}ms` } as CSSProperties}
            >
              <div className={s.serviceTop}>
                <span>0{i + 1}</span>
                <ServiceIcon icon={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul>
                {item.items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
              <div className={s.result}>
                <small>РЕЗУЛЬТАТ</small>
                <p>{item.result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.process} aria-labelledby="production-process">
        <p className={s.eyebrow}>Як працюємо</p>
        <h2 id="production-process" data-reveal="fade">
          <span>Від «маємо ідею»</span>
          <br />
          до «можна публікувати».
        </h2>
        <div className={s.steps}>
          {productionProcess.map((item, i) => (
            <article
              key={item.title}
              data-reveal="fade"
              style={{ '--reveal-delay': `${i * 80}ms` } as CSSProperties}
            >
              <span className={s.stepNumber}>0{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <small>{item.note}</small>
            </article>
          ))}
        </div>
      </section>

      <section className={s.package} aria-labelledby="production-package">
        <div className={s.packageIntro} data-reveal="fade">
          <p className={s.eyebrow}>Контент у вашому ритмі</p>
          <h2 id="production-package">
            Один запуск.
            <br />
            Або щомісяця.
          </h2>
          <p>
            Почнемо з конкретної задачі або сплануємо регулярну співпрацю. Ви заздалегідь знаєте,
            які матеріали, коли й у яких форматах отримаєте.
          </p>
          <AnchorLink href="#contact" className={c.darkButton}>
            Зібрати свій контент-пакет <ArrowUpRight />
          </AnchorLink>
        </div>
        <div className={s.packageCards}>
          <article data-reveal="card">
            <span>01 / ПРОЄКТ</span>
            <h3>Під задачу</h3>
            <p>
              Рекламний запуск, подкаст, інтерв’ю або серія роликів. Від ідеї до погодженого набору
              файлів.
            </p>
            <ul>
              <li>Конкретний обсяг і результат</li>
              <li>Узгоджені версії та формати</li>
              <li>Строки й раунди правок до старту</li>
            </ul>
          </article>
          <article data-reveal="card">
            <span>02 / РЕГУЛЯРНО</span>
            <h3>Під ваш план</h3>
            <p>
              Послідовна робота з темами, сценаріями та монтажем. Один стиль і зрозумілий графік
              передачі.
            </p>
            <ul>
              <li>Контент-план на місяць</li>
              <li>Погоджена кількість матеріалів</li>
              <li>Адаптації для ваших каналів</li>
            </ul>
          </article>
        </div>
      </section>

      <section className={s.related} aria-label="Суміжні послуги">
        <div>
          <p className={s.eyebrow}>Продовжимо вашу історію</p>
          <h2>Контент у єдиному стилі.</h2>
        </div>
        <AnchorLink href="/graphic-design">
          <span>
            Графічний дизайн<small>Обкладинки, соцмережі та реклама</small>
          </span>
          <ArrowUpRight />
        </AnchorLink>
        <AnchorLink href="/branding">
          <span>
            Брендинг<small>Характер, голос і візуальна система</small>
          </span>
          <ArrowUpRight />
        </AnchorLink>
      </section>
      <Faq items={productionFaq} />
      <ContactSection variant="production" />
    </div>
  );
}
