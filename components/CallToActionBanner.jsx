import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CallToActionBanner({
  heading = "Ready to Join Our School Community?",
  description = "Visit our campus in Subathu or connect with our admissions team to learn about enrollment for Classes Nursery to 10.",
  primaryAction = { label: "View Admission Process", href: "/admissions" },
  secondaryAction = { label: "Contact Admissions", href: "/contact" },
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white px-6 py-10 md:px-12 md:py-12 shadow-lg">
      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
            {heading}
          </h2>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {primaryAction && (
            <Link
              href={primaryAction.href}
              className="btn-press inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 px-5 py-3 text-sm sm:text-base font-bold text-slate-950 shadow-md"
            >
              {primaryAction.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className="btn-press inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm sm:text-base font-semibold text-white"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
