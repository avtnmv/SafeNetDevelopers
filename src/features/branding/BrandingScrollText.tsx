'use client';

import { Fragment, useEffect, useRef } from 'react';
import s from './Branding.module.scss';

export function BrandingScrollText({ paragraphs }: { paragraphs: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const words = Array.from(element.querySelectorAll<HTMLElement>('[data-fill-word]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, (viewport * 0.8 - rect.top) / (rect.height + viewport * 0.4)));
      words.forEach((word, index) => {
        const fill = Math.min(1, Math.max(0, progress * words.length - index));
        word.style.setProperty('--fill', `${fill * 100}%`);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={root} className={s.possibilitiesText}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          {paragraph.split(' ').map((word, index) => (
            <Fragment key={index}>
              {index > 0 && ' '}
              <span className={s.fillWord} data-fill-word>{word}</span>
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}
