"use client";

/**
 * VIEW: the movement on a blog post page. The words and pictures are rendered on the
 * server; these wrappers only add motion, and stay still for people who ask for that.
 */
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** The <article>, with a reading-progress bar and a "back to top" button. */
export function PostShell({ labelledBy, children }: { labelledBy: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // 0 at the top of the post, 1 when its last line has come into view.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = ref.current?.querySelector("[data-post-hero]");
    if (!hero) return;
    const watcher = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    watcher.observe(hero);
    return () => watcher.disconnect();
  }, []);

  const backToTop = () => {
    // How it scrolls (smooth or not) follows the site's CSS, including reduced motion.
    window.scrollTo({ top: 0 });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <>
      <motion.div
        aria-hidden
        data-reading-progress
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-leaf"
        style={{ scaleX: reduce ? scrollYProgress : smooth }}
      />
      <article ref={ref} data-blog-post aria-labelledby={labelledBy}>
        {children}
      </article>
      <AnimatePresence>
        {pastHero && (
          <motion.button
            type="button"
            onClick={backToTop}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3 }}
            // Sits just above the WhatsApp button.
            className="fixed bottom-[5.5rem] right-6 z-40 grid size-12 place-items-center rounded-full border border-sage/50 bg-white text-sage-deep shadow-[0_10px_30px_-14px_rgb(46_46_46/0.45)] hover:bg-sage-100 md:bottom-28 md:right-9"
          >
            <ArrowUp aria-hidden className="size-5" />
            <span className="sr-only">Back to top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Full-width cover that always shows the whole picture, so words in it are never cut.
 * A blurred copy behind fills the sides and carries the slow drift and zoom.
 */
export function PostCover({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.2]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <div
      ref={ref}
      className="relative aspect-video max-h-[70svh] w-full overflow-hidden bg-sage-100"
    >
      <motion.div
        className="absolute inset-0"
        style={{ scale: reduce ? 1.1 : scale, y: reduce ? 0 : y }}
      >
        <Image src={src} alt="" fill sizes="10vw" className="object-cover opacity-70 blur-2xl" />
      </motion.div>
      <Image src={src} alt="" fill preload sizes="100vw" className="object-contain" />
    </div>
  );
}

/**
 * Fades each paragraph, heading, list and quote up as it is reached. Only blocks still
 * below the screen are hidden, so nothing already visible blinks, and without
 * JavaScript everything simply shows.
 */
export function FadeInBlocks({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !ref.current) return;
    const blocks = Array.from(
      ref.current.querySelectorAll<HTMLElement>("[data-post-body] > *"),
    ).filter((block) => block.getBoundingClientRect().top > window.innerHeight);

    const watcher = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const block = entry.target as HTMLElement;
            block.style.transitionDelay = `${Math.min(index, 4) * 70}ms`;
            block.dataset.fade = "in";
            watcher.unobserve(block);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    blocks.forEach((block) => {
      block.dataset.fade = "wait";
      watcher.observe(block);
    });

    return () => {
      watcher.disconnect();
      blocks.forEach((block) => {
        delete block.dataset.fade;
        block.style.transitionDelay = "";
      });
    };
  }, [reduce]);

  return <div ref={ref}>{children}</div>;
}
