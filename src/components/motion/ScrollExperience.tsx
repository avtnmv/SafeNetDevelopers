'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';
import { useCounters } from './useCounters';

/** One scroll controller and one reveal observer; scrolling never updates React state. */
export function ScrollExperience() {
  const pathname = usePathname();
  useCounters(pathname);
  const scroll = useRef<Lenis | null>(null);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-ambient]');
    const visible = new Set<Element>();
    const sync = () =>
      targets.forEach((element) => {
        element.dataset.active = String(visible.has(element) && !document.hidden);
      });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      sync();
    });
    targets.forEach((element) => observer.observe(element));
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      targets.forEach((element) => delete element.dataset.active);
    };
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    let generation = 0;

    async function configure() {
      const current = ++generation;
      scroll.current?.destroy();
      scroll.current = null;
      if (reduced.matches || !finePointer.matches || navigator.hardwareConcurrency <= 2) return;

      const { default: Lenis } = await import('lenis');
      if (current !== generation) return;
      scroll.current = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
        anchors: false,
        stopInertiaOnNavigate: true,
        prevent: (node) => node.tagName === 'TEXTAREA' || node.hasAttribute('data-scroll-native'),
      });
      syncScroll();
    }

    function syncScroll() {
      if (document.hidden || document.documentElement.dataset.menuOpen === 'true')
        scroll.current?.stop();
      else scroll.current?.start();
    }
    function onMenu(event: Event) {
      if ((event as CustomEvent<{ open: boolean }>).detail.open || document.hidden)
        scroll.current?.stop();
      else scroll.current?.start();
    }
    document.addEventListener('site:menu', onMenu);
    document.addEventListener('visibilitychange', syncScroll);
    void configure();
    reduced.addEventListener('change', configure);
    finePointer.addEventListener('change', configure);
    return () => {
      generation++;
      scroll.current?.destroy();
      scroll.current = null;
      reduced.removeEventListener('change', configure);
      finePointer.removeEventListener('change', configure);
      document.removeEventListener('site:menu', onMenu);
      document.removeEventListener('visibilitychange', syncScroll);
    };
  }, []);

  useEffect(() => {
    function onAnchor(event: Event) {
      const hash = (event as CustomEvent<{ hash: string }>).detail.hash;
      let id: string;
      try {
        id = decodeURIComponent(hash.replace(/^#/, ''));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      const focus = () => target.focus({ preventScroll: true });
      if (scroll.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        scroll.current.resize();
        scroll.current.scrollTo(target, {
          offset: 0,
          duration: 1.1,
          lerp: 0,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: focus,
        });
      } else {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 82),
          behavior: reduced ? 'instant' : 'smooth',
        });
        focus();
      }
    }
    document.addEventListener('site:anchor', onAnchor);
    return () => document.removeEventListener('site:anchor', onAnchor);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;

    function observe() {
      observer?.disconnect();
      const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
      if (reduced.matches || !('IntersectionObserver' in window)) {
        delete document.documentElement.dataset.motion;
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        },
        { threshold: 0, rootMargin: '0px 0px -7% 0px' },
      );
      for (const element of targets) {
        // Content already visible at navigation time stays immediately readable (including LCP).
        if (element.getBoundingClientRect().top < window.innerHeight * 0.93) {
          element.classList.add('is-visible');
        } else if (!element.classList.contains('is-visible')) {
          observer.observe(element);
        }
      }
      document.documentElement.dataset.motion = 'ready';
    }

    observe();
    scroll.current?.resize();
    const hashFrame = requestAnimationFrame(() => {
      if (window.location.hash)
        document.dispatchEvent(
          new CustomEvent('site:anchor', { detail: { hash: window.location.hash } }),
        );
      else {
        // Reset both native scrolling and any pending smooth-scroll target on page navigation.
        scroll.current?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    });
    reduced.addEventListener('change', observe);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(hashFrame);
      reduced.removeEventListener('change', observe);
      delete document.documentElement.dataset.motion;
    };
  }, [pathname]);

  return null;
}
