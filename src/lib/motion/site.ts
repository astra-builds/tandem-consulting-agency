// Behaviour shared by every page: smooth scroll, header, reveals, page changes.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger, SplitText, moving, finePointer } from './core';

const root = document.documentElement;
(window as Window & { __alive?: boolean }).__alive = true;

let lenis: Lenis | null = null;
if (moving && finePointer) {
  lenis = new Lenis({ lerp: 0.11, anchors: { offset: -90 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* header: takes the tone of whatever is under it, and steps aside on the way down */
const header = document.querySelector<HTMLElement>('[data-header]')!;
let lastY = scrollY;
let queued = false;
function readHeader() {
  queued = false;
  const y = scrollY;
  const under = document
    .elementsFromPoint(innerWidth / 2, 36)
    .find((el) => !header.contains(el) && el.closest('[data-head], [data-tone]'));
  const holder = under?.closest<HTMLElement>('[data-head], [data-tone]');
  if (holder) header.dataset.tone = holder.dataset.head || holder.dataset.tone;
  // an opening keeps the header bare only while it still fills the screen
  const opening = under?.closest('[data-opening]');
  const inOpening = !!opening && opening.getBoundingClientRect().bottom >= innerHeight - 2;
  header.classList.toggle('solid', y > 40 && !inOpening);
  const open = header.querySelector('details')?.open;
  if (Math.abs(y - lastY) > 6) {
    header.classList.toggle('tucked', y > lastY && y > innerHeight * 0.5 && !inOpening && !open);
    lastY = y;
  }
}
const queueHeader = () => { if (!queued) { queued = true; requestAnimationFrame(readHeader); } };
addEventListener('scroll', queueHeader, { passive: true });
addEventListener('resize', queueHeader);
addEventListener('header:read', queueHeader);
readHeader();

const details = header.querySelector('details');
details?.addEventListener('toggle', () => (details.open ? lenis?.stop() : lenis?.start()));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && details?.open) { details.open = false; details.querySelector('summary')?.focus(); } });

/* primary buttons lean toward the cursor */
if (moving && finePointer) {
  for (const el of document.querySelectorAll<HTMLElement>('[data-magnetic]')) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * 0.22}px`);
      el.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.32}px`);
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--mx'); el.style.removeProperty('--my'); });
  }
}

if (moving) {
  document.fonts.ready.then(() => {
    /* headings rise line by line */
    for (const el of document.querySelectorAll<HTMLElement>('[data-lines]')) {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
        onSplit: (split) => gsap.from(split.lines, {
          yPercent: 112, rotate: 3, transformOrigin: '0 100%', duration: 1.25, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
      });
    }
    ScrollTrigger.refresh();
  });

  /* each bent edge unfolds as its section arrives */
  for (const edge of document.querySelectorAll<HTMLElement>('[data-edge]')) {
    gsap.fromTo(edge.querySelector('svg'), { scaleY: 0.08, transformOrigin: '50% 100%' }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: edge.parentElement, start: 'top bottom', end: 'top 35%', scrub: true },
    });
  }

  const giant = document.querySelector('[data-giant]');
  if (giant) {
    gsap.from(giant.querySelectorAll('.blade-top, .blade-stem, .blade-flag, .logo-word'), {
      x: (i) => [-420, 0, 420, 0][i] ?? 0, y: (i) => [260, 520, -260, 60][i] ?? 0, opacity: 0, ease: 'none', stagger: 0.04,
      scrollTrigger: { trigger: giant, start: 'top bottom', end: 'bottom 88%', scrub: 0.6 },
    });
  }

  /* page changes */
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest('a');
    if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.target || link.hasAttribute('download') || link.origin !== location.origin) return;
    if (link.pathname === location.pathname && link.search === location.search) return;
    e.preventDefault();
    try { sessionStorage.setItem('tc-wipe', '1'); } catch {}
    root.classList.add('leaving');
    setTimeout(() => location.assign(link.href), 720);
  });
}

function arrive() {
  if (!root.classList.contains('arriving')) return;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.replace('arriving', 'arrived');
    setTimeout(() => root.classList.remove('arrived'), 1100);
  }));
}
arrive();
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  root.classList.remove('leaving', 'arriving', 'arrived');
  try { sessionStorage.removeItem('tc-wipe'); } catch {}
});
/* pages without their own opening sequence release hidden states here */
if (!document.querySelector('[data-opening]')) root.classList.remove('anim');
