import { AnchorLink } from '@/components/navigation/AnchorLink';
import { CreativeHeading } from '@/features/creative/CreativeHeading';
import { Faq } from '@/features/home/Faq';
import { ContactSection } from '@/features/contact/ContactSection';
import { WorkCarousel } from './WorkCarousel';
import { GraphicHeroPhones } from './GraphicHeroPhones';
import { designServices, designProcess, designFaq } from './data';
import c from '@/features/creative/Creative.module.scss';
import s from './GraphicDesign.module.scss';
import { ServiceHeroBackground } from '@/components/services/ServiceHeroBackground';
import m from '@/components/services/ServiceMotion.module.scss';

export function GraphicDesignPage() {
  return (
    <div className={s.page}>
      <section className={s.hero} aria-labelledby="graphic-title">
        <ServiceHeroBackground />
        <nav className={s.crumbs} aria-label="Навігаційний шлях">
          <AnchorLink href="/#creative-services">Наші послуги</AnchorLink>
          <span>/</span>
          <span aria-current="page">Графічний дизайн</span>
        </nav>
        <div className={s.heroGrid}>
          <div className={`${s.heroCopy} ${m.enter}`}>
            <h1 id="graphic-title">
              Вас мають
              <br />
              помітити.
              <br />
              <span>І запам’ятати.</span>
            </h1>
            <p className={s.heroDescription}>
              Рекламні креативи, соцмережі, презентації та друковані матеріали. Для окремої задачі
              або регулярної роботи з вашим брендом.
            </p>
            <div className={s.actions}>
              <AnchorLink href="#contact" className={c.lightButton}>
                Обговорити дизайн
              </AnchorLink>
              <AnchorLink href="#design-work" className={s.secondary}>
                Переглянути роботи
              </AnchorLink>
            </div>
          </div>
          <div className={m.visual}>
            <GraphicHeroPhones />
          </div>
        </div>
      </section>

      <section
        className={s.showcase}
        id="design-work"
        tabIndex={-1}
        data-anchor-target
        aria-labelledby="design-showcase"
      >
        <div className={s.showcaseHeader}>
          <h2 id="design-showcase">Приклади робіт</h2>
        </div>
        <WorkCarousel />
      </section>

      <section className={s.services} id="design-services" tabIndex={-1} data-anchor-target>
        <CreativeHeading
          title="Що створюємо для вашого бізнесу"
          description="Окремий макет або серія матеріалів — визначимо потрібні формати під вашу задачу."
        />
        <div className={s.serviceList}>
          {designServices.map((item) => (
            <article className={s.serviceRow} key={item.number} data-reveal="fade" tabIndex={0}>
              <span className={s.number}>{item.number}</span>
              <h3>{item.title}</h3>
              <div className={s.serviceDetails}>
                <div className={s.serviceDetailsClip}>
                  <p>{item.description}</p>
                  <ul className={s.tags}>
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.process} aria-labelledby="design-process">
        <div className={s.processHeading} data-reveal="fade">
          <p className={s.eyebrow}>Як працюємо</p>
          <h2 id="design-process">Від задачі до готових матеріалів</h2>
        </div>
        <div className={s.steps}>
          {designProcess.map((step, i) => (
            <article key={step.title} data-reveal="fade">
              <span className={s.stepNumber}>0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.situations} aria-labelledby="design-intro">
        <h2 id="design-intro">Коли потрібен дизайн</h2>
        <div>
          {[
            ['Готуєте запуск', 'Потрібні креативи, банери та презентація з узгодженою подачею.'],
            [
              'Матеріали виглядають по-різному',
              'Треба привести соцмережі, рекламу й документи до спільного стилю.',
            ],
            [
              'Задачі виникають щотижня',
              'Потрібна команда, яка працюватиме з вашим брендом регулярно.',
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.collaboration} aria-label="Формати співпраці">
        <CreativeHeading
          label="Формати співпраці"
          title="Одна задача чи постійна підтримка?"
          description="Обсяг робіт, строки, вартість і раунди правок погоджуємо до старту."
        />
        <div className={s.collaborationGrid}>
          <article data-reveal="card">
            <span className={s.eyebrow}>01 / Проєктна робота</span>
            <h3>Дизайн для окремої задачі</h3>
            <p>
              Один макет, презентація або комплект матеріалів для запуску. Визначаємо потрібні
              формати й готуємо їх до використання.
            </p>
            <ul>
              <li>Погоджений перелік матеріалів</li>
              <li>Зрозумілі етапи та строки</li>
              <li>Файли для публікації або друку</li>
            </ul>
            <AnchorLink href="#contact" className={c.darkButton}>
              Обговорити задачу
            </AnchorLink>
          </article>
          <article data-reveal="card">
            <span className={s.eyebrow}>02 / Регулярна співпраця</span>
            <h3>Регулярна дизайн-підтримка</h3>
            <p>
              Для команд, яким постійно потрібні нові матеріали. Погоджуємо обсяг, пріоритети та
              порядок роботи із задачами.
            </p>
            <ul>
              <li>Робота з матеріалами вашого бренду</li>
              <li>Узгоджений план і пріоритети</li>
              <li>Адаптації та шаблони за домовленістю</li>
            </ul>
            <AnchorLink href="#contact" className={c.darkButton}>
              Обговорити підтримку
            </AnchorLink>
          </article>
        </div>
        <div className={s.related}>
          <div>
            <span>Потрібно створити логотип або фірмовий стиль?</span>
            <p>
              Це окремий напрям — брендинг. Для замовлення графічних матеріалів готовий брендбук не
              обов’язковий.
            </p>
          </div>
          <div className={s.relatedLinks}>
            <AnchorLink href="/branding">Дізнатися про брендинг</AnchorLink>
          </div>
        </div>
      </section>
      <Faq
        title="Запитання перед стартом"
        description={null}
        items={designFaq.map((item) =>
          item.question === 'Ви допоможете з текстами та зображеннями?'
            ? {
                ...item,
                answer: (
                  <>
                    {item.answer} Для створення відеоматеріалів є окремий напрям —{' '}
                    <AnchorLink href="/content-production">контент-продакшн</AnchorLink>.
                  </>
                ),
              }
            : item,
        )}
      />
      <ContactSection variant="graphic" />
    </div>
  );
}
