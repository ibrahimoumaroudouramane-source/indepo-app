import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Split the text content of a node into per-character spans.
 * Returns the created span elements so GSAP can animate them.
 */
function splitToChars(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? '';
  el.textContent = '';
  const chars: HTMLElement[] = [];
  for (const ch of text) {
    const span = document.createElement('span');
    span.className = 'split-char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
    chars.push(span);
  }
  return chars;
}

/**
 * Split the text content of a node into per-line wrapper spans.
 * Lines are determined by wrapping at the element's width.
 * Returns the created line wrapper elements.
 */
function splitToLines(el: HTMLElement): HTMLElement[] {
  const text = el.textContent ?? '';
  el.textContent = '';

  // Measure a single character width to approximate wrapping
  const measureSpan = document.createElement('span');
  measureSpan.style.visibility = 'hidden';
  measureSpan.style.position = 'absolute';
  measureSpan.style.whiteSpace = 'pre';
  el.appendChild(measureSpan);

  const maxWidth = el.clientWidth;
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    measureSpan.textContent = test;
    if (measureSpan.offsetWidth > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  measureSpan.remove();

  const lineEls: HTMLElement[] = [];
  for (const line of lines) {
    const wrapper = document.createElement('span');
    wrapper.className = 'split-line block';
    const inner = document.createElement('span');
    inner.className = 'block';
    inner.textContent = line;
    wrapper.appendChild(inner);
    el.appendChild(wrapper);
    el.appendChild(document.createTextNode('\n'));
    lineEls.push(inner);
  }
  return lineEls;
}

interface UseSplitTextOptions {
  type?: 'chars' | 'lines';
  stagger?: number;
  duration?: number;
  y?: number;
  delay?: number;
  start?: string;
}

/**
 * Hook: animate a heading's text on scroll using a split effect.
 * - `chars`: each character fades + rises with a stagger.
 * - `lines`: each line slides up from behind an overflow-hidden mask.
 */
export function useSplitText<T extends HTMLElement = HTMLHeadingElement>(
  options: UseSplitTextOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    type = 'chars',
    stagger = 0.02,
    duration = 0.8,
    y = 24,
    delay = 0,
    start = 'top 85%',
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets =
        type === 'chars' ? splitToChars(el) : splitToLines(el);

      gsap.set(targets, { yPercent: type === 'lines' ? 120 : 0, opacity: type === 'lines' ? 1 : 0, y: type === 'lines' ? 0 : y });

      gsap.to(targets, {
        yPercent: 0,
        opacity: 1,
        y: 0,
        duration,
        ease: 'power3.out',
        stagger,
        delay,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [type, stagger, duration, y, delay, start]);

  return ref;
}

interface UseFadeUpOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
}

/**
 * Hook: fade-up a container's children on scroll with a stagger.
 */
export function useFadeUp<T extends HTMLElement = HTMLDivElement>(options: UseFadeUpOptions = {}) {
  const ref = useRef<T>(null);
  const { y = 40, duration = 0.9, stagger = 0.12, delay = 0, start = 'top 85%' } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = el.children;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        ease: 'power3.out',
        stagger,
        delay,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [y, duration, stagger, delay, start]);

  return ref;
}

/**
 * Hook: simple fade-up for a single element on scroll.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: { y?: number; duration?: number; delay?: number; start?: string } = {}
) {
  const ref = useRef<T>(null);
  const { y = 40, duration = 0.9, delay = 0, start = 'top 85%' } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        opacity: 0,
        duration,
        ease: 'power3.out',
        delay,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [y, duration, delay, start]);

  return ref;
}

/**
 * Refresh all ScrollTriggers — call after route changes / image loads.
 */
export function refreshScroll() {
  ScrollTrigger.refresh();
}
