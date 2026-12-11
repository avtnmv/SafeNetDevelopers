import { AnchorLink } from '@/components/navigation/AnchorLink';
import { ArrowUpRight } from '@/components/ui/ArrowUpRight';
import { CreativeHeading } from '@/features/creative/CreativeHeading';
import { Faq } from '@/features/home/Faq';
import { ContactSection } from '@/features/contact/ContactSection';
import { DesignArtwork, DesignMark } from './DesignArtwork';
import { designServices, designProcess, designFaq } from './data';
import c from '@/features/creative/Creative.module.scss';
import s from './GraphicDesign.module.scss';
import { ServiceHeroBackground } from '@/components/services/ServiceHeroBackground';
import { ServiceBadges } from '@/components/services/ServiceBadges';
import { ScrollFillText } from '@/components/services/ScrollFillText';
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
            <p className={s.eyebrow}>Графічний дизайн для бізнесу</p>
            <h1 id="graphic-title">
              Вас мають
              <br />
              помітити.
              <br />
              <span>І запам’ятати.</span>
            </h1>
            <p className={s.heroDescription}>
              Від Instagram-профілю до рекламної кампанії. Створюємо дизайн, який об’єднує всі точки
              контакту з вашим брендом.
            </p>
            <div className={s.actions}>
              <AnchorLink href="#contact" className={c.lightButton}>
                Обговорити дизайн <ArrowUpRight />
              </AnchorLink>
              <AnchorLink href="#design-services" className={s.secondary}>
                Що ми створюємо
              </AnchorLink>
            </div>
          </div>
          <div className={m.visual}>
            <DesignArtwork kind="hero" />
            <ServiceBadges
              items={[
                { label: 'Соцмережі', icon: 'frame' },
                { label: 'Рекламні креативи', icon: 'spark' },
                { label: 'Презентації', icon: 'slides' },
              ]}
            />
          </div>
        </div>
        <div className={s.heroFooter}>
          <span>Один стиль. Усі формати.</span>
          <span>Digital / Social / Print</span>
        </div>
      </section>

      <section className={s.intro} aria-labelledby="design-intro">
        <p className={s.eyebrow}>Цілісно. Впізнавано. Доречно.</p>
        <div>
          <h2 id="design-intro" data-reveal="fade">
            Ваш бізнес різний.
            <br />
            Ваш стиль — <span>єдиний.</span>
          </h2>
          <ScrollFillText
            className={s.introText}
            paragraphs={[
              'Сьогодні потрібна карусель, завтра — презентація, а за тиждень — рекламний запуск. Ми допомагаємо тримати всі матеріали в одному стилі та працюємо з кожним форматом під його задачу.',
            ]}
          />
        </div>
      </section>

      <section className={s.showcase} aria-labelledby="design-showcase">
        <div className={s.showcaseHeader} data-reveal="fade">
          <h2 id="design-showcase">Одна ідея. Багато втілень.</h2>
          <p>Концептуальні приклади форматів</p>
        </div>
        <div className={s.showcaseGrid}>
          <figure className={s.wideExample} data-reveal="card">
            <DesignArtwork kind="social" />
            <figcaption>
              <span>01 / Соцмережі та реклама</span>
              <span>Впізнаваність у кожному дописі</span>
            </figcaption>
          </figure>
          <figure data-reveal="card">
            <DesignArtwork kind="slides" />
            <figcaption>
              <span>02 / Презентації</span>
              <span>Ідеї, що легко зрозуміти</span>
            </figcaption>
          </figure>
          <figure data-reveal="card">
            <DesignArtwork kind="print" />
            <figcaption>
              <span>03 / Друковані матеріали</span>
              <span>Стиль за межами екрана</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={s.services} id="design-services" tabIndex={-1} data-anchor-target>
        <CreativeHeading
          label="Що створюємо"
          title="Увесь дизайн. В одній команді."
          description="Окремий макет або комплексне оформлення — зберемо потрібний набір під ваші канали, контент і задачі."
        />
        <div>
          {designServices.map((item) => (
            <article className={s.serviceRow} key={item.number} data-reveal="fade">
              <span className={s.number}>{item.number}</span>
              <h3>{item.title}</h3>
              <div>
                <p>{item.description}</p>
                <ul className={s.tags}>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.process} aria-labelledby="design-process">
        <div className={s.processHeading} data-reveal="fade">
          <p className={s.eyebrow}>Як працюємо</p>
          <h2 id="design-process">
            Від «є задача»
            <br />
            до «готово до запуску».
          </h2>
          <DesignMark />
        </div>
        <div className={s.steps}>
          {designProcess.map((step, i) => (
            <article key={step.title} data-reveal="fade">
              <span className={s.stepNumber}>0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className={s.stepNote}>{step.note}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={s.collaboration} aria-labelledby="design-collaboration">
        <CreativeHeading
          label="Формати співпраці"
          title="Одна задача чи постійна підтримка?"
          description="Працюємо в зручному для вас ритмі. Склад робіт, строки, вартість і кількість раундів правок погоджуємо до старту."
        />
        <div className={s.collaborationGrid}>
          <article data-reveal="card">
            <span className={s.eyebrow}>01 / Проєктна робота</span>
            <h3>
              Потрібно тут.
              <br />
              Потрібно конкретно.
            </h3>
            <p>
              Запуск, подія, презентація або серія креативів. Визначаємо задачу й доводимо матеріали
              до готовності.
            </p>
            <ul>
              <li>Чіткий перелік макетів і форматів</li>
              <li>Погоджені етапи та дедлайни</li>
              <li>Підготовка файлів до використання</li>
            </ul>
            <AnchorLink href="#contact" className={c.darkButton}>
              Обговорити задачу <ArrowUpRight />
            </AnchorLink>
          </article>
          <article data-reveal="card">
            <span className={s.eyebrow}>02 / Регулярна співпраця</span>
            <h3>
              Ваш дизайн.
              <br />У робочому ритмі.
            </h3>
            <p>
              Коли контент і рекламні матеріали потрібні постійно. Погоджуємо план, пріоритети й
              обсяг на місяць.
            </p>
            <ul>
              <li>Єдина стилістика всіх матеріалів</li>
              <li>Послідовна робота з вашими задачами</li>
              <li>Шаблони для повторюваних форматів</li>
            </ul>
            <AnchorLink href="#contact" className={c.darkButton}>
              Обговорити підтримку <ArrowUpRight />
            </AnchorLink>
          </article>
        </div>
        <div className={s.related}>
          <div>
            <span>Потрібен фундамент для дизайну?</span>
            <p>Назву, логотип і фірмовий стиль створюємо в межах брендингу.</p>
          </div>
          <div className={s.relatedLinks}>
            <AnchorLink href="/branding">
              Дізнатися про брендинг <ArrowUpRight />
            </AnchorLink>
            <AnchorLink href="/content-production">
              Контент-продакшн <ArrowUpRight />
            </AnchorLink>
          </div>
        </div>
      </section>
      <Faq items={designFaq} />
      <ContactSection variant="graphic" />
    </div>
  );
}
