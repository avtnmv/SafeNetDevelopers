'use client';

import { useEffect, useRef } from 'react';
import s from './ProductionFlow.module.scss';

const steps = [
  {
    title: 'Створюємо цілісний образ',
    text: 'Починаємо з оформлення, яке допомагає впізнати бізнес і зрозуміти його пропозицію з першого погляду.',
    items: [
      'Комплексне оформлення профілю',
      'Обкладинки для Reels',
      'Єдина візуальна система матеріалів',
    ],
    image: 'Оформлення профілю та обкладинки',
    asset: 'identity',
  },
  {
    title: 'Знайомимо з вашим бізнесом',
    text: 'Розкриваємо продукт, пояснюємо його цінність і даємо аудиторії привід залишитися з вами.',
    items: [
      'Каруселі для Instagram',
      'Оформлення YouTube-каналу',
      'Банер каналу та обкладинки відео',
    ],
    image: 'Каруселі та оформлення YouTube',
    asset: 'introduction',
  },
  {
    title: 'Привертаємо нову увагу',
    text: 'Адаптуємо повідомлення під рекламні майданчики та ведемо зацікавлених людей до вашої пропозиції.',
    items: [
      'Рекламні креативи',
      'Банери для сайтів і розсилок',
      'Рекламні банери для маркетплейсів',
    ],
    image: 'Рекламні креативи та банери',
    asset: 'advertising',
  },
  {
    title: 'Допомагаємо обрати продукт',
    text: 'Показуємо товар зрозуміло: що це, кому підходить і які переваги має. Структуруємо інформацію для рішення про покупку.',
    items: [
      'Картинки товарів',
      'Інфографіка для маркетплейсів',
      'Візуальне пояснення характеристик і переваг',
    ],
    image: 'Картки товарів та інфографіка',
    asset: 'product',
  },
  {
    title: 'Підсилюємо вашу пропозицію',
    text: 'Збираємо аргументи в послідовну історію, з якою команді зручно презентувати бізнес і вести переговори.',
    items: [
      'Презентації',
      'Комерційні пропозиції',
      'Матеріали для зустрічей із клієнтами та партнерами',
    ],
    image: 'Презентації та комерційні пропозиції',
    asset: 'proposal',
  },
  {
    title: 'Продовжуємо контакт офлайн',
    text: 'Переносимо той самий візуальний образ у друковані матеріали — від першого знайомства до взаємодії у вашому закладі.',
    items: ['Візитки та флаєри', 'Буклети', 'Меню та інша поліграфія'],
    image: 'Поліграфія та друковані матеріали',
    asset: 'print',
  },
];

export function ProductionFlow() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line) return;
    const markers = Array.from(list.querySelectorAll<HTMLElement>('[data-flow-marker]'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = list.getBoundingClientRect().top;
      const centers = markers.map((marker) => {
        const rect = marker.getBoundingClientRect();
        return rect.top + rect.height / 2 - top;
      });
      const start = centers[0];
      const length = centers[centers.length - 1] - start;
      const cursor = window.innerHeight * 0.58 - top;
      const progress = Math.max(0, Math.min(1, (cursor - start) / Math.max(1, length)));
      line.style.top = `${start}px`;
      line.style.height = `${length}px`;
      line.style.setProperty('--progress', String(progress));
      markers.forEach((marker, i) => {
        marker.dataset.reached = String(cursor >= centers[i]);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(list);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={s.section} aria-labelledby="production-process" id="production-flow">
      <header className={s.heading}>
        <h2 id="production-process">
          Від першого знайомства
          <br />
          до вибору вашого бізнесу
        </h2>
        <p>
          Поєднуємо матеріали в послідовний шлях для клієнта. Кожен етап має свою задачу — від
          впізнаваності до зрозумілої пропозиції.
        </p>
      </header>
      <div className={s.timeline}>
        <div className={s.line} ref={lineRef} aria-hidden="true">
          <span />
        </div>
        <ol ref={listRef} className={s.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={s.step}>
              <div className={s.copy}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ul>
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <span
                className={s.marker}
                data-flow-marker
                data-reached="false"
                aria-label={`Етап ${i + 1}`}
              >
                0{i + 1}
              </span>
              <figure className={s.visual}>
                <div className={s.imageSlot}>
                  <img
                    src={`/media/production-flow/${step.asset}-1200.webp`}
                    srcSet={`/media/production-flow/${step.asset}-640.webp 640w, /media/production-flow/${step.asset}-1200.webp 1200w`}
                    sizes="(max-width: 700px) calc(100vw - 96px), (max-width: 1000px) 44vw, 45vw"
                    alt={`Демонстраційна концепція: ${step.image}`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>{step.image} · Демонстраційна концепція</figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
