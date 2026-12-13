import type { ReactNode } from 'react';
import { Disclosure } from '@/components/ui/Disclosure';
import { faq } from './data';
import s from './Faq.module.scss';

export function Faq({
  items = faq,
  title = 'Запитання',
  description = 'Маєте запитання? Ми підготували відповіді на все, що потрібно знати про співпрацю з нами.',
}: {
  items?: ReadonlyArray<{ question: string; answer: ReactNode }>;
  title?: string;
  description?: string | null;
}) {
  return (
    <section
      id="faq"
      tabIndex={-1}
      data-anchor-target
      aria-labelledby="faq-heading"
      className={`${s.section} ${s.faq}`}
    >
      <div>
        <h2 id="faq-heading">{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div>
        {items.map((item) => (
          <Disclosure key={item.question} title={item.question}>
            <p>{item.answer}</p>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}
