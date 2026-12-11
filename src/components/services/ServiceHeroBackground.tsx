'use client';

import { useEffect, useId, useRef } from 'react';
import s from './ServiceHeroBackground.module.scss';

// Matching Bézier commands keep the morph continuous, including the loop boundary.
const ribbons = [
  [
    'M-140 -120C100 -100 90 220 310 210S550 10 420 -140',
    'M-140 -120C40 100 210 320 360 160S450 -20 570 -140',
    'M-140 -120C170 -10 150 120 350 100S650 80 510 -140',
  ],
  [
    'M-150 80C240 240 -100 370 240 390S470 280 870 100',
    'M-150 180C80 20 60 460 290 320S590 210 870 220',
    'M-150 30C160 300 -80 270 220 440S610 60 870 60',
  ],
  [
    'M150 600C100 350 330 360 430 500S700 590 880 370',
    'M70 600C200 260 400 440 480 450S760 470 880 300',
    'M230 600C70 420 290 250 510 420S680 650 880 420',
  ],
];

export function ServiceHeroBackground() {
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = svg.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    const sync = () => {
      if (reduced.matches || document.hidden || !visible) element.pauseAnimations();
      else element.unpauseAnimations();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div className={s.background} aria-hidden="true">
      <svg ref={svg} viewBox="0 0 720 450" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <filter
            id={`${id}-soft`}
            x="-30%"
            y="-50%"
            width="160%"
            height="200%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <linearGradient id={`${id}-base`} x2="1" y2="1">
            <stop stopColor="#343139" />
            <stop offset=".5" stopColor="#242129" />
            <stop offset="1" stopColor="#3a353f" />
          </linearGradient>
          {ribbons.map((poses, index) => (
            <path key={index} id={`${id}-ribbon-${index}`} d={poses[0]}>
              <animate
                attributeName="d"
                values={[...poses, poses[0]].join(';')}
                dur="24s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.333333;0.666667;1"
                keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1"
              />
            </path>
          ))}
        </defs>
        <path fill={`url(#${id}-base)`} d="M0 0h720v450H0z" />
        <g filter={`url(#${id}-soft)`} fill="none" strokeLinecap="round">
          {ribbons.map((_, index) => (
            <use
              key={`rim-${index}`}
              href={`#${id}-ribbon-${index}`}
              stroke="#302168"
              strokeWidth="118"
            />
          ))}
          {ribbons.map((_, index) => (
            <use
              key={`core-${index}`}
              href={`#${id}-ribbon-${index}`}
              stroke="#030205"
              strokeWidth="100"
            />
          ))}
        </g>
      </svg>
      <div className={s.grain} />
      <div className={s.shade} />
    </div>
  );
}
