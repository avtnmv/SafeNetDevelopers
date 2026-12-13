'use client';

import { useState } from 'react';
import { productionServices } from './data';
import s from './ProductionPage.module.scss';

export function ProductionServices() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className={s.serviceList}
      data-active={active !== null}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setActive(null);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setActive(null);
      }}
    >
      {productionServices.map((item, i) => {
        const open = active === i;
        return (
          <article
            className={s.service}
            key={item.title}
            data-open={open}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setActive(i);
            }}
          >
            <h3>
              <button
                className={s.serviceTrigger}
                id={`production-service-${i}`}
                aria-expanded={open}
                aria-controls={`production-service-panel-${i}`}
                onClick={(event) => {
                  if (event.detail === 0 || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    setActive(open ? null : i);
                  }
                }}
              >
                <span className={s.serviceNumber}>0{i + 1}</span>
                <span>{item.title}</span>
                <span className={s.servicePlus} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              className={s.servicePanel}
              id={`production-service-panel-${i}`}
              role="region"
              aria-labelledby={`production-service-${i}`}
              aria-hidden={!open}
              inert={!open}
            >
              <div className={s.servicePanelClip}>
                <div className={s.serviceBody}>
                  <p>{item.description}</p>
                  <ul>{item.items.map((text) => <li key={text}>{text}</li>)}</ul>
                  {i === 3 && (
                    <p className={s.note}>
                      Для UGC-форматів працюємо з погодженими матеріалами клієнта або креатора.
                    </p>
                  )}
                  <div className={s.result}>
                    <span>Результат</span>
                    <p>{item.result}</p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
