import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";

type GalleryItem = {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  aspect?: string;
  colSpan?: string;
};

const DEFAULT_ITEMS: GalleryItem[] = [
  {
    id: "1",
    title: "Hexagon Ceiling & Storefront",
    category: "Storefront Night View",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796983981151-l6wr96ih.jpg",
    alt: "Downtown Hair Studio lit storefront at night showing hexagon ceiling",
    colSpan: "lg:col-span-2 lg:row-span-2",
    aspect: "aspect-[4/3] lg:aspect-auto lg:h-full",
  },
  {
    id: "2",
    title: "Daytime Storefront & Decals",
    category: "Exterior Studio",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796983981152-34vretrg.jpg",
    alt: "Downtown Hair Studio storefront in daylight with window decals",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "3",
    title: "The Barber Team",
    category: "Four Skilled Barbers",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796983981153-aupt2z9h.jpg",
    alt: "Four barbers in maroon shirts at Downtown Hair Studio",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "4",
    title: "Master Barber Craft",
    category: "Precision Haircuts & Fades",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238484-enqpiqa2.jpg",
    alt: "Barber styling client's hair at Downtown Hair Studio",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "5",
    title: "Modern Styling Stations",
    category: "Studio Interior",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238486-ktzdyex2.jpg",
    alt: "Modern studio interior styling chairs and mirrors",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "6",
    title: "Reception & Contactless Payments",
    category: "Front Desk",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238485-t22107ej.jpg",
    alt: "Reception desk counter at Downtown Hair Studio",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "7",
    title: "Atmospheric Overhead Lighting",
    category: "Custom Lighting",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972238483-dq71xrvs.jpg",
    alt: "Barber shop chairs beneath custom hexagon ceiling lights",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/3]",
  },
  {
    id: "8",
    title: "Grooming Accessories",
    category: "Craftsmanship",
    src: "https://storage.googleapis.com/webild/users/user_3Mm2znDqcOnmWNNsayzwhIwcnAa/uploaded-1796972123290-z6hllp83.jpg",
    alt: "Razor and grooming accessories",
    colSpan: "lg:col-span-1",
    aspect: "aspect-[4/3]",
  },
];

type ShopPhotoGalleryProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: GalleryItem[];
  ariaLabel?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

export default function ShopPhotoGallery({
  label = "STUDIO GALLERY",
  title = "Inside Downtown Hair Studio",
  description = "Explore our modern Mays Hill barbershop, custom hexagon lighting, and the crew dedicated to your style.",
  items = DEFAULT_ITEMS,
  ariaLabel = "Photo Gallery",
}: ShopPhotoGalleryProps) {
  const reduce = useReducedMotion();
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  return (
    <section
      aria-label={ariaLabel}
      className="relative z-10 overflow-hidden bg-background py-[var(--section-space)] text-foreground border-t border-border/40"
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 lg:mb-14">
          {label && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold"
            >
              + {label}
            </motion.p>
          )}

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="mt-3 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[0.98] tracking-[var(--heading-tracking)]"
          >
            {title}
          </motion.h2>

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              className="mt-4 text-[length:var(--text-body)] text-muted-foreground leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE, delay: index * 0.05 }}
              className={`group relative cursor-pointer overflow-hidden border border-border/60 bg-card p-1.5 ${
                item.colSpan ?? ""
              }`}
              onClick={() => setActivePhoto(item)}
            >
              <div className={`relative ${item.aspect ?? "aspect-[4/3]"} overflow-hidden`}>
                <Media
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Gradient & Hover Info */}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-90" />

                <div className="absolute inset-0 p-5 flex flex-col justify-end transition-transform duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-white uppercase leading-snug">
                    {item.title}
                  </h3>
                </div>

                {/* Expand Icon */}
                <div aria-hidden="true" className="absolute top-4 right-4 size-8 border border-white/20 bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden bg-card border border-border shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
                <div>
                  <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-foreground">
                    {activePhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  className="size-9 border border-border flex items-center justify-center text-foreground hover:bg-white/10 transition-colors"
                  aria-label="Close photo view"
                >
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Image */}
              <div className="relative flex-1 bg-black flex items-center justify-center min-h-[50vh] p-4">
                <Media
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
