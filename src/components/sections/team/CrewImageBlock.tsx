import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";

type CrewImageBlockProps = {
  label?: string;
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

export default function CrewImageBlock({
  label = "MEET THE CREW",
  title = "Four skilled barbers. One standard.",
  subtitle = "With years of experience and sharp attention to detail, our team delivers consistent quality haircuts, smooth fades, and precision beard trims daily.",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796983981153-aupt2z9h.jpg",
  imageAlt = "Downtown Hair Studio crew of four barbers in maroon shirts",
  ariaLabel = "Meet the Crew",
}: CrewImageBlockProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      ref={ref}
      aria-label={ariaLabel}
      className="relative z-10 overflow-hidden bg-background py-[var(--section-space)] text-foreground border-t border-border/40"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Text Content */}
          <div className="flex flex-col items-start lg:col-span-5">
            {label && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="inline-flex items-center gap-2"
              >
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">
                  + {label}
                </p>
              </motion.div>
            )}

            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
              className="mt-4 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[0.98] tracking-[var(--heading-tracking)]"
            >
              {title}
            </motion.h2>

            {subtitle && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
                className="mt-5 text-[length:var(--text-body)] text-muted-foreground leading-relaxed max-w-xl"
              >
                {subtitle}
              </motion.p>
            )}

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/80 font-semibold"
            >
              <div className="flex items-center gap-2">
                <span className="size-1.5 bg-foreground/60" />
                <span>Mays Hill Studio</span>
              </div>
              <span className="opacity-30">•</span>
              <span>Open Daily Until 8pm</span>
            </motion.div>
          </div>

          {/* Image Block */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              className="group relative overflow-hidden border border-border/60 bg-card p-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <MotionMedia
                  src={imageSrc}
                  alt={imageAlt}
                  loading="lazy"
                  decoding="async"
                  style={reduce ? undefined : { y: imageY }}
                  className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-white/90 font-semibold">
                  <span>Downtown Hair Studio</span>
                  <span>Mays Hill Barber Crew</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
