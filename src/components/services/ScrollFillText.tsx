'use client';

import { Fragment, useEffect, useRef } from 'react';
import s from './ScrollFillText.module.scss';

/** Scroll-driven typography; no render loop or work while the text is off screen. */
export function ScrollFillText({
  paragraphs,
  className = '',
}: {
  paragraphs: string[];
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const words = Array.from(element.querySelectorAll<HTMLElement>('[data-service-word]'));
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let listening = false;
    const previous = new Array<number>(words.length).fill(-1);
    function update() {
      frame = 0;
      const rect = element!.getBoundingClientRect();
      const progress = reduced.matches
        ? 1
        : Math.min(
            1,
            Math.max(0, (innerHeight * 0.88 - rect.top) / (rect.height + innerHeight * 0.25)),
          );
      words.forEach((word, index) => {
        const fill = Math.round(Math.min(1, Math.max(0, progress * words.length - index)) * 100);
        if (fill !== previous[index]) {
          word.style.setProperty('--fill', `${fill}%`);
          previous[index] = fill;
        }
      });
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    function listen(active: boolean) {
      if (active === listening) return;
      listening = active;
      if (active) window.addEventListener('scroll', schedule, { passive: true });
      else window.removeEventListener('scroll', schedule);
    }
    const observer = new IntersectionObserver(([entry]) => {
      listen(entry.isIntersecting && !reduced.matches);
      schedule();
    });
    const sync = () => {
      const rect = element.getBoundingClientRect();
      listen(!reduced.matches && rect.bottom > 0 && rect.top < innerHeight);
      schedule();
    };
    observer.observe(element);
    const resize = new ResizeObserver(sync);
    resize.observe(element);
    reduced.addEventListener('change', sync);
    window.addEventListener('resize', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      listen(false);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);
  return (
    <div ref={root} className={`${s.text} ${className}`}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          {paragraph.split(' ').map((word, index) => (
            <Fragment key={index}>
              {index > 0 && ' '}
              <span className={s.word} data-service-word>
                {word}
              </span>
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}
