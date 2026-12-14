import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  image,
  facts,
  align = "center",
  children,
}) {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 28]
  );

  const isSplit = Boolean(image);
  const isCentered = !isSplit && align === "center";

  const renderAction = (action, variant) => {
    if (!action) return null;
    const classes =
      variant === "primary"
        ? "btn-press inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 px-5 py-3 text-sm sm:text-base font-bold text-slate-950 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        : "btn-press inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm sm:text-base font-semibold text-white backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300";

    const content = (
      <>
        {action.label}
        {variant === "primary" && <ArrowRight className="h-4 w-4" />}
      </>
    );

    if (action.external) {
      return (
        <a
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={action.href} className={classes}>
        {content}
      </Link>
    );
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-slate-900 via-blue-900 to-blue-800 text-white shadow-xl"
    >
      <div
        className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl"
        aria-hidden="true"
      />

      <div
        className={`relative px-6 py-10 sm:px-10 sm:py-12 lg:px-12 ${
          isSplit
            ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center lg:py-14"
            : isCentered
            ? "max-w-4xl mx-auto text-center lg:py-14"
            : "max-w-4xl lg:py-14"
        }`}
      >
        <div
          className={`${isSplit ? "lg:col-span-7" : ""} hero-stagger`}
        >
          {eyebrow && (
            <p
              style={{ "--delay": "0ms" }}
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-amber-300 mb-3"
            >
              {eyebrow}
            </p>
          )}

          <h1
            style={{ "--delay": "0ms" }}
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.14] text-white"
          >
            {title}
          </h1>

          {subtitle && (
            <p
              style={{ "--delay": "70ms" }}
              className={`mt-4 text-base sm:text-lg text-blue-100/95 leading-relaxed ${
                isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
              }`}
            >
              {subtitle}
            </p>
          )}

          {(primaryAction || secondaryAction) && (
            <div
              style={{ "--delay": "120ms" }}
              className={`mt-6 flex flex-wrap items-center gap-3 ${
                isCentered ? "justify-center" : ""
              }`}
            >
              {renderAction(primaryAction, "primary")}
              {renderAction(secondaryAction, "secondary")}
            </div>
          )}

          {facts && facts.length > 0 && (
            <dl
              style={{ "--delay": "165ms" }}
              className={`mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-4 ${
                isCentered ? "text-left" : "text-left"
              }`}
            >
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className={fact.spanFullOnMobile ? "col-span-2 sm:col-span-1" : ""}
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-blue-200/80">
                    {fact.label}
                  </dt>
                  <dd
                    className={`mt-0.5 text-sm font-semibold ${
                      fact.highlight ? "text-amber-200" : "text-white"
                    }`}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {children && (
            <div style={{ "--delay": "150ms" }} className="mt-6">
              {children}
            </div>
          )}
        </div>

        {image && (
          <div className="lg:col-span-5">
            <div className="hero-media-enter relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl">
              <motion.div
                style={{ y: photoY }}
                className="absolute -top-2 -bottom-10 inset-x-0 will-change-transform"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
