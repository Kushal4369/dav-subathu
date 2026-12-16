import Head from "next/head";
import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase, Calendar, FileCheck2, GraduationCap, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import ParallaxPhoto from "@/components/ParallaxPhoto";
import WhyChooseGrid from "@/components/WhyChooseGrid";
import CallToActionBanner from "@/components/CallToActionBanner";
import SchoolAnnouncements from "./components/SchoolAnnouncements";
import LatestHappenings from "./components/LatestHappenings";

const CAMPUS_SPACES = [
  {
    title: "Modern School Library",
    description: "Quiet reading tables and curated academic and reference books.",
    image: "/Library.png",
    alt: "Students reading at tables in the D.A.V. Subathu library",
    range: [-16, 16],
  },
  {
    title: "Science Laboratories",
    description: "Practical apparatus for hands-on physics, chemistry, and biology.",
    image: "/Science Lab.png",
    alt: "Students conducting experiments in the science laboratory",
    range: [16, -16],
  },
  {
    title: "Computer Laboratory",
    description: "Dedicated workstations supporting digital literacy and computing.",
    image: "/Computer Lab.png",
    alt: "D.A.V. Subathu computer lab workstations",
    range: [-16, 16],
  },
];

const QUICK_LINKS = [
  {
    title: "Admissions",
    detail: "Classes Nursery to 10 · Enquiry & process",
    href: "/admissions",
    icon: GraduationCap,
    accent: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    title: "Academic Calendar 2026",
    detail: "Download official CBSE schedule (PDF)",
    href: "/pdfs/ACADEMIC%20CALENDAR%202026.pdf",
    external: true,
    icon: Calendar,
    accent: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    title: "Staff Vacancies",
    detail: "Apply before 31st December, 2026",
    href: "/vacancies-page",
    icon: Briefcase,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    title: "Mandatory Disclosure",
    detail: "CBSE affiliation & statutory certificates",
    href: "/mandatory-disclosure",
    icon: FileCheck2,
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    title: "Code of Conduct & Safe Campus",
    detail: "CBSE norms, Anti-Tobacco (ToFEI) & POCSO",
    href: "/code-of-conduct",
    icon: ShieldCheck,
    accent: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu — CBSE School</title>
        <meta
          name="description"
          content="D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu, Solan (H.P.) — Affiliated to CBSE New Delhi (Affiliation No. 630374). Academics, admissions, events, and campus life."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        {/* 1. Hero & Campus Showcase */}
        <PageHero
          eyebrow="Affiliated to CBSE New Delhi · Affiliation No. 630374"
          title="D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu"
          subtitle="Providing value-based CBSE education from Nursery to Class 10 in the hills of Subathu, Solan (H.P.) — balancing strong academics, character, and co-curricular growth."
          primaryAction={{ label: "Apply for Admission", href: "/admissions" }}
          secondaryAction={{ label: "Contact School", href: "/contact" }}
          image={{
            src: "/DAV_School.jpg",
            alt: "D.A.V. Subathu campus building and basketball court",
          }}
          facts={[
            { label: "Location", value: "Subathu, Solan (H.P.)" },
            { label: "Classes", value: "Nursery to Class 10" },
            {
              label: "School Motto",
              value: "Satyamev Jayate · Est. 2023",
              highlight: true,
              spanFullOnMobile: true,
            },
          ]}
        />

        {/* 2. Announcements & Quick School Links */}
        <section aria-label="Announcements and quick access">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <SchoolAnnouncements />
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                      Quick Campus Access
                    </h2>
                    <p className="text-xs text-slate-500">
                      Key information for parents and applicants
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {QUICK_LINKS.map((item) => {
                    const Icon = item.icon;
                    const cardContent = (
                      <div className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 transition-[transform,border-color,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm active:scale-[0.99]">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${item.accent}`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 group-hover:text-blue-700 truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform duration-150" />
                      </div>
                    );

                    if (item.external) {
                      return (
                        <a
                          key={item.title}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {cardContent}
                        </a>
                      );
                    }

                    return (
                      <Link key={item.title} href={item.href}>
                        {cardContent}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Latest Happenings Interactive Carousel */}
        <LatestHappenings />

        {/* 4. Why Choose D.A.V. Subathu? */}
        <WhyChooseGrid />

        {/* 5. Campus Learning Spaces (Parallax Photo Depth Showcase) */}
        <section
          aria-labelledby="campus-spaces-heading"
          className="rounded-2xl md:rounded-3xl border border-slate-200 bg-slate-50/80 px-5 sm:px-8 md:px-10 py-10 md:py-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
                Infrastructure
              </p>
              <h2
                id="campus-spaces-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              >
                Campus Learning Spaces
              </h2>
              <p className="mt-1.5 text-slate-600 text-sm sm:text-base max-w-2xl">
                Well-equipped laboratories, reading rooms, and activity spaces
                built for practical learning.
              </p>
            </div>
            <Link
              href="/infrastructure"
              className="btn-press inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 self-start md:self-auto"
            >
              View All Facilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAMPUS_SPACES.map((space) => (
              <Link
                key={space.title}
                href="/infrastructure"
                className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200 active:scale-[0.99]"
              >
                <ParallaxPhoto
                  src={space.image}
                  alt={space.alt}
                  range={space.range}
                  className="aspect-[4/3] w-full rounded-xl mb-4"
                />
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {space.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {space.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Admissions Call to Action */}
        <CallToActionBanner />
      </div>
    </>
  );
}
