import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './Pricing.module.scss';
import { PricingCard } from './PricingCard';
import { pricingPlans } from './pricing-data';
export function Pricing() {
  return (
    <section
      id="pricing"
      tabIndex={-1}
      data-anchor-target
      className={s.section}
      aria-label="Вартість послуг"
    >
      <SectionHeading label="Формати співпраці" title="Сайт під вашу задачу" />
      <div className={s.cards}>
        {pricingPlans.map((plan) => (
          <div key={plan.id} className={s.offers}>
            <PricingCard offer={plan.offers[0]} seo={false} />
          </div>
        ))}
      </div>
      <div className={s.note}>
        <p className={s.noteLabel}>Прозора оцінка</p>
        <p className={s.pricingNote}>
          Вартість залежить від структури, функцій та інтеграцій. Після обговорення задачі готуємо
          пропозицію з погодженим обсягом робіт, ціною та термінами.
        </p>
      </div>
      <p className={s.extras}>
        Для проєктів до $1 500 — оплата 50/50, від $1 500 — у три етапи: 30/40/30. Додаткові
        функції, мовні версії, реклама та SEO-просування оцінюються окремо.
      </p>
    </section>
  );
}
