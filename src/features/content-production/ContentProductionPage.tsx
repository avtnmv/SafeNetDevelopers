import { ServicePromo } from '@/components/services/ServicePromo';
import { AnchorLink } from '@/components/navigation/AnchorLink';
import { CreativeHeading } from '@/features/creative/CreativeHeading';
import { ContactSection } from '@/features/contact/ContactSection';
import { Faq } from '@/features/home/Faq';
import { ProductionContactLink } from './ProductionContactLink';
import { ProductionServices } from './ProductionServices';
import { ProductionFlow } from './ProductionFlow';
import { ProductionSituations } from './ProductionSituations';
import { productionFaq } from './data';
import c from '@/features/creative/Creative.module.scss';
import s from './ProductionPage.module.scss';

export function ContentProductionPage() {
  return (
    <div className={s.page}>
      <section className={s.hero} aria-labelledby="production-title">
        <nav className={s.crumbs} aria-label="Навігаційний шлях">
          <AnchorLink href="/#creative-services">Наші послуги</AnchorLink>
          <span>/</span>
          <span aria-current="page">Контент-продакшн</span>
        </nav>
        <h1 id="production-title">
          Від сценарію
          <br />
          <span>до готового відео.</span>
        </h1>
        <div className={s.heroBottom}>
          <p>
            Плануємо контент, пишемо сценарії та монтуємо відео для соцмереж, реклами й YouTube.
            Підключаємося на потрібному етапі або працюємо з вами регулярно.
          </p>
          <div className={s.actions}>
            <ProductionContactLink className={c.lightButton}>
              Обговорити задачу
            </ProductionContactLink>
            <AnchorLink href="#production-services" className={s.textLink}>
              Що ми робимо
            </AnchorLink>
          </div>
        </div>
      </section>

      <ProductionSituations />

      <section className={s.services} id="production-services" tabIndex={-1} data-anchor-target>
        <CreativeHeading
          title="Що беремо на себе"
          description="Можна замовити окремий етап або поєднати кілька послуг в одному проєкті."
        />
        <ProductionServices />
      </section>

      <ProductionFlow />
      <ServicePromo
        id="production-design-title"
        title="Потрібні обкладинки, банери або оформлення соцмереж?"
        href="/graphic-design"
        buttonLabel="Переглянути графічний дизайн"
      />
      <Faq items={productionFaq} title="Перед початком роботи" description={null} />
      <ContactSection variant="production" />
    </div>
  );
}
