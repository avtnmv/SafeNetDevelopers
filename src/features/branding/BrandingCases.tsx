'use client';
import { useEffect, useRef, useState } from 'react';
import s from './BrandingCases.module.scss';

const cases = [
  { image: 'bist', title: 'BIST', detail: 'Тютюн для кальянів', height: 832, tags: ['Брендинг'] },
  {
    image: 'skyrend',
    title: 'SkyRend',
    detail: 'Виробництво дронів',
    height: 832,
    tags: ['Брендинг', 'Вебсайт'],
  },
  {
    image: 'yol',
    title: 'YOL',
    detail: 'Логістична компанія',
    height: 832,
    tags: ['Брендинг', 'Вебсайт', 'Застосунок'],
  },
  {
    image: 'hotel-insights',
    title: 'Hotel Insights',
    detail: 'Готельний форум by Hoteliero',
    height: 832,
    tags: ['Брендинг', 'Вебсайт'],
  },
  {
    image: 'safenet-cyber',
    title: 'SafeNet Cyber',
    detail: 'Кібербезпека',
    height: 736,
    tags: ['Брендинг', 'Вебсайт'],
  },
  {
    image: 'ultimate',
    title: 'Ultimate Media Club',
    detail: 'Футбольний медіаклуб',
    height: 832,
    tags: ['Брендинг', 'Мерч'],
  },
];
export function BrandingCases() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const hovering = useRef(false);
  const focused = useRef(false);
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const element = track.current;
    const first = group.current;
    const root = viewport.current;
    if (!element || !first || !root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const touch = matchMedia('(hover: none)');
    let frame = 0,
      previous = 0,
      offset = 0,
      speed = 38,
      width = first.getBoundingClientRect().width,
      visible = true;
    const resize = new ResizeObserver(() => {
      width = first.getBoundingClientRect().width;
    });
    resize.observe(first);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(root);
    function tick(now: number) {
      const dt = Math.min((now - (previous || now)) / 1000, 0.05);
      previous = now;
      const target = focused.current || dialog.current?.open ? 0 : hovering.current ? 1 : 38;
      speed += (target - speed) * (1 - Math.exp(-dt * 7));
      if (visible && !document.hidden && !reduced.matches && !touch.matches && width > 0) {
        offset = (offset + speed * dt) % width;
        element!.style.transform = `translate3d(${-offset}px,0,0)`;
      } else if (reduced.matches || touch.matches) {
        offset = 0;
        element!.style.transform = '';
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
    };
  }, []);
  return (
    <section className={s.section} id="branding-work" tabIndex={-1} data-anchor-target>
      <header className={s.heading}>
        <h2>
          Як бренд виглядає
          <br />
          та звучить у житті
        </h2>
      </header>
      <div
        ref={viewport}
        className={s.viewport}
        onPointerLeave={() => {
          hovering.current = false;
          viewport.current?.removeAttribute('data-hover');
        }}
        onFocusCapture={() => {
          focused.current = true;
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) focused.current = false;
        }}
      >
        <div ref={track} className={s.track}>
          {[0, 1].map((copy) => (
            <div
              className={s.group}
              key={copy}
              ref={copy === 0 ? group : undefined}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {cases.map((item, index) => (
                <button
                  type="button"
                  className={s.card}
                  key={item.image}
                  tabIndex={copy === 1 ? -1 : 0}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== 'mouse') return;
                    hovering.current = true;
                    viewport.current?.setAttribute('data-hover', 'true');
                  }}
                  onPointerMove={(event) => {
                    const bounds = viewport.current!.getBoundingClientRect();
                    cursor.current!.style.left = `${event.clientX - bounds.left}px`;
                    cursor.current!.style.top = `${event.clientY - bounds.top}px`;
                  }}
                  onClick={() => {
                    setSelected(index);
                    dialog.current?.showModal();
                  }}
                  aria-label={`Дивитесь: ${item.title} — ${item.detail}`}
                >
                  <div className={s.image}>
                    <img
                      src={`/media/branding/${item.image}-1280.webp`}
                      srcSet={`/media/branding/${item.image}-640.webp 640w, /media/branding/${item.image}-1280.webp 1280w`}
                      sizes="(max-width: 809px) 82vw, (max-width: 1333px) 48vw, 640px"
                      alt={`${item.title} — ${item.detail}`}
                      width="1280"
                      height={item.height}
                      loading="lazy"
                      draggable="false"
                    />
                  </div>
                  <div className={s.caption}>
                    <span>{item.title}</span>
                    <span className={s.badges}>
                      {item.tags.map((tag) => (
                        <span key={tag} className={s.badge}>
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
        <span ref={cursor} className={s.cursor} aria-hidden="true">
          Дивитесь
        </span>
      </div>
      <dialog
        className={s.dialog}
        ref={dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button className={s.close} type="button" onClick={() => dialog.current?.close()}>
          Закрити
        </button>
        <img
          src={`/media/branding/${cases[selected].image}-1280.webp`}
          alt={`${cases[selected].title} — ${cases[selected].detail}`}
          width="1280"
          height={cases[selected].height}
        />
        <p>
          {cases[selected].title} / {cases[selected].detail}
        </p>
      </dialog>
    </section>
  );
}
