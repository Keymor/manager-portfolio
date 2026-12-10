import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power3.out";

// Scoped to #app so a route change can cleanly revert everything.
let ctx: gsap.Context | null = null;

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Subtle 3D tilt that follows the cursor on cards. */
function initTilt(el: HTMLElement): void {
  const maxDeg = 6;
  gsap.set(el, { transformPerspective: 800 });
  const rotX = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power2.out" });
  const rotY = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power2.out" });

  el.addEventListener("mousemove", (e: MouseEvent) => {
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotY(px * maxDeg * 2);
    rotX(-py * maxDeg * 2);
  });
  el.addEventListener("mouseleave", () => {
    rotX(0);
    rotY(0);
  });
}

/** Press-to-squash + lift on buttons and links styled as buttons. */
function initButtons(): void {
  document.querySelectorAll<HTMLElement>(".btn").forEach((btn) => {
    btn.addEventListener("pointerenter", () =>
      gsap.to(btn, { y: -3, duration: 0.25, ease: "power2.out" })
    );
    btn.addEventListener("pointerdown", () =>
      gsap.to(btn, { scale: 0.94, y: 0, duration: 0.12, ease: "power2.out" })
    );
    const release = () =>
      gsap.to(btn, { scale: 1, y: 0, duration: 0.5, ease: "back.out(2.5)" });
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointerleave", () => {
      release();
    });
  });
}

/**
 * (Re)initialises all animations for the currently rendered page.
 * Called by the router after every render; previous page's tweens and
 * ScrollTriggers are reverted first.
 */
export function initAnimations(): void {
  ctx?.revert();
  ctx = null;

  if (prefersReducedMotion()) return;

  ctx = gsap.context(() => {
    // Page transition
    gsap.from(".page", { opacity: 0, y: 14, duration: 0.45, ease: EASE });

    // Entrance for hero / page headings
    const heads = document.querySelectorAll<HTMLElement>(
      ".hero > *, .page-head > *, .notfound > *"
    );
    if (heads.length > 0) {
      gsap.from(heads, {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        delay: 0.05,
        ease: EASE,
      });
    }

    // Scroll reveals for cards and content blocks
    const reveals = gsap.utils.toArray<HTMLElement>(
      ".stat, .preview-card, .achievement-card, .timeline-item, .about-card, " +
        ".skill-group, .list-card, .contact-info, .contact-form"
    );
    reveals.forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.65,
        ease: EASE,
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          toggleActions: "play none none reverse",
        },
      });
    });

    // Timeline dots pop in with their item
    document.querySelectorAll<HTMLElement>(".timeline-dot").forEach((dot) => {
      gsap.from(dot, {
        scale: 0,
        duration: 0.5,
        delay: 0.2,
        ease: "back.out(3)",
        scrollTrigger: {
          trigger: dot,
          start: "top 92%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, "#app");

  // Cursor tilt on cards
  document
    .querySelectorAll<HTMLElement>(".preview-card, .achievement-card")
    .forEach(initTilt);

  // Button micro-interactions
  initButtons();
}