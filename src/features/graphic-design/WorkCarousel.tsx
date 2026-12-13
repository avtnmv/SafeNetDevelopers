'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { Disclosure } from '@/components/ui/Disclosure';
import projectStyles from '@/features/projects/Projects.module.scss';
import s from './WorkCarousel.module.scss';

const creatives = [
  {
    src: '/media/graphic-design/hr-creative.webp',
    alt: 'Рекламний креатив — вакансія HR-менеджера',
  },
  {
    src: '/media/graphic-design/chat-creative.webp',
    alt: 'Рекламний креатив — вакансія чат-менеджера',
  },
  {
    src: '/media/graphic-design/glasses-creative.webp',
    alt: 'Рекламний креатив — сонцезахисні окуляри',
  },
  { src: '/media/graphic-design/smas-creative.webp', alt: 'Рекламний креатив — SMAS-ліфтинг' },
  {
    src: '/media/graphic-design/netherlands-creative.webp',
    alt: 'Рекламний креатив — вакансія в Нідерландах',
  },
  {
    src: '/media/graphic-design/medical-forum-creative.webp',
    alt: 'Рекламний креатив — Medical Business Forum',
  },
  {
    src: '/media/graphic-design/operator-creative.webp',
    alt: 'Рекламний креатив — вакансія оператора',
  },
  {
    src: '/media/graphic-design/pixelpulse-creative.webp',
    alt: 'Рекламний креатив — PixelPulse Coin',
  },
];
const tabs = ['Презентації', 'Креативи'];

type WorkSlide = {
  src: string;
  srcSet?: string;
  alt: string;
  aspectRatio?: number;
  title?: string;
  summary?: {
    activity: string;
    before: string;
    after: string;
    result: string;
    resultHighlight?: string;
  };
};

export function WorkCarousel({
  slides,
  label = 'Проєкти',
}: {
  slides?: WorkSlide[];
  label?: string;
}) {
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState(0);
  const count = slides?.length ?? 8;
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [restart, setRestart] = useState(0);
  const running = !paused && visible && pageVisible;

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) setPaused(true);
    const onMotion = () => {
      if (motion.matches) setPaused(true);
    };
    const onVisibility = () => setPageVisible(!document.hidden);
    onVisibility();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.3,
    });
    if (root.current) observer.observe(root.current);
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotion);
    };
  }, []);
  const move = (direction: number) => setActive((value) => (value + direction + count) % count);
  const select = (index: number) => {
    setTab(index);
    setActive(0);
  };

  return (
    <div
      className={`${s.work} ${slides ? s.projectWork : ''}`}
      ref={root}
      style={
        slides
          ? ({ '--slide-ratio': slides[active].aspectRatio ?? 16 / 9 } as CSSProperties)
          : undefined
      }
    >
      {!slides && (
        <div className={s.tabs} role="tablist" aria-label="Формат робіт">
          {tabs.map((label, index) => (
            <button
              key={label}
              id={`work-tab-${index}`}
              role="tab"
              aria-selected={tab === index}
              aria-controls="work-panel"
              tabIndex={tab === index ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => {
                if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
                  event.preventDefault();
                  const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - tab;
                  select(next);
                  document.getElementById(`work-tab-${next}`)?.focus();
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        id="work-panel"
        role={slides ? 'region' : 'tabpanel'}
        aria-labelledby={slides ? undefined : `work-tab-${tab}`}
        aria-label={slides ? label : undefined}
        className={`${s.panel} ${tab === 1 ? s.portrait : ''}`}
      >
        <div
          className={s.stage}
          aria-roledescription="карусель"
          aria-label={slides ? label : tabs[tab]}
        >
          {Array.from({ length: count }, (_, index) => {
            const delta = (index - active + count) % count;
            const position = delta > count / 2 ? delta - count : delta;
            return (
              <div
                key={`${tab}-${index}`}
                className={`${s.slide} ${position === 0 ? s.current : s.side} ${Math.abs(position) > 1 ? s.offscreen : ''}`}
                style={
                  {
                    '--position': position,
                    aspectRatio: slides?.[index].aspectRatio,
                  } as CSSProperties
                }
                aria-hidden={position !== 0}
              >
                {slides ? (
                  <img
                    src={slides[index].src}
                    srcSet={slides[index].srcSet}
                    alt={slides[index].alt}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 700px) 78vw, 66vw"
                  />
                ) : tab === 1 && creatives[index] ? (
                  <Image
                    src={creatives[index].src}
                    alt={creatives[index].alt}
                    fill
                    sizes="(max-width: 700px) 55vw, 360px"
                  />
                ) : (
                  <div className={s.placeholder}>
                    <span>{tab === 0 ? 'Презентація' : 'Креатив'}</span>
                    <strong>Слайд 0{index + 1}</strong>
                    <small>Місце для вашого макета</small>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {!slides && (
          <>
            <button
              className={`${s.arrow} ${s.previous}`}
              onClick={() => move(-1)}
              aria-label="Попередній слайд"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m14 6-6 6 6 6" />
              </svg>
            </button>
            <button
              className={`${s.arrow} ${s.next}`}
              onClick={() => move(1)}
              aria-label="Наступний слайд"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m10 6 6 6-6 6" />
              </svg>
            </button>
          </>
        )}
        {slides?.[active].summary && (
          <div
            className={s.projectCaption}
            onClickCapture={(event) => {
              if ((event.target as HTMLElement).closest('summary')) setPaused(true);
            }}
          >
            <Disclosure
              key={active}
              reveal={false}
              className={`${projectStyles.caseDisclosure} ${s.projectDisclosure}`}
              title={
                <div className={projectStyles.caseHeading}>
                  <h3>{slides[active].title}</h3>
                  <span>/ {slides[active].summary.activity}</span>
                </div>
              }
              indicator={
                <>
                  <span>Детальніше</span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    focusable="false"
                  >
                    <path d="M5 19 19 5M5 5h14v14" />
                  </svg>
                </>
              }
            >
              <div className={projectStyles.caseResults}>
                <p>
                  <strong>До:</strong> {slides[active].summary.before}
                </p>
                <p>
                  <strong>Після:</strong> {slides[active].summary.after}
                </p>
                <p>
                  <strong>Результат:</strong>{' '}
                  {slides[active].summary.resultHighlight && (
                    <strong>{slides[active].summary.resultHighlight} </strong>
                  )}
                  {slides[active].summary.result}
                </p>
              </div>
            </Disclosure>
          </div>
        )}
        <div className={s.playback}>
          <div className={s.pagination} role="group" aria-label="Оберіть слайд">
            {Array.from({ length: count }, (_, index) => (
              <button
                key={index}
                className={`${s.dot} ${active === index ? s.activeDot : ''}`}
                aria-label={`Слайд ${index + 1}`}
                aria-current={active === index ? 'true' : undefined}
                onClick={() => {
                  setActive(index);
                  setRestart((value) => value + 1);
                }}
              >
                <span className={s.dotTrack}>
                  {active === index && (
                    <span
                      key={`${tab}-${active}-${restart}`}
                      className={s.dotFill}
                      style={{ animationPlayState: running ? 'running' : 'paused' }}
                      onAnimationEnd={() => move(1)}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button
            className={s.playToggle}
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Продовжити показ слайдів' : 'Призупинити показ слайдів'}
          >
            {paused ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
