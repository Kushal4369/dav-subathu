import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Languages,
  Laptop,
  LayoutGrid,
  Library,
  Mail,
  MapPin,
  Palette,
  Phone,
  Search,
  ShieldCheck,
  Table2,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const TGT_QUALIFICATIONS = [
  "Bachelor's Degree from a recognized university with at least 50% marks in aggregate as well as in the concerned subjects.",
  "B.Ed. or any equivalent degree from a recognized university.",
  "Should have passed TET/CTET.",
  "Proficiency in teaching in Hindi and English medium.",
];

const JOBS = [
  {
    id: "principal",
    title: "Principal",
    category: "Administration",
    qualificationGroup: "principal",
    icon: Award,
    qualifications: [
      "Master's Degree from a recognized university with at least 50% marks in aggregate.",
      "B.Ed. or equivalent teaching degree from a recognized university.",
      "Relevant teaching and administrative experience as per CBSE norms.",
    ],
  },
  {
    id: "tgt-science",
    title: "TGT Science",
    category: "Teaching",
    qualificationGroup: "tgt",
    icon: FlaskConical,
    qualifications: TGT_QUALIFICATIONS,
  },
  {
    id: "tgt-social-science",
    title: "TGT Social Science",
    category: "Teaching",
    qualificationGroup: "tgt",
    icon: Globe,
    qualifications: TGT_QUALIFICATIONS,
  },
  {
    id: "tgt-maths",
    title: "TGT Maths",
    category: "Teaching",
    qualificationGroup: "tgt",
    icon: Calculator,
    qualifications: TGT_QUALIFICATIONS,
  },
  {
    id: "tgt-hindi",
    title: "TGT Hindi (L.T.)",
    category: "Teaching",
    qualificationGroup: "tgt",
    icon: Languages,
    qualifications: TGT_QUALIFICATIONS,
  },
  {
    id: "tgt-english",
    title: "TGT English (L.T.)",
    category: "Teaching",
    qualificationGroup: "tgt",
    icon: BookOpen,
    qualifications: TGT_QUALIFICATIONS,
  },
  {
    id: "tgt-sanskrit",
    title: "TGT Sanskrit",
    category: "Teaching",
    qualificationGroup: "tgt",
    icon: Languages,
    qualifications: TGT_QUALIFICATIONS,
  },
  {
    id: "prt",
    title: "PRT",
    category: "Teaching",
    qualificationGroup: "prt",
    icon: GraduationCap,
    qualifications: [
      "The candidate must have JBT with 50% marks / Diploma in Elementary Education (D.El.Ed.).",
      "OR Bachelor's degree from a recognized university with at least 50% marks, B.Ed. (with a 6-month bridge course).",
      "Should have passed TET/CTET.",
    ],
  },
  {
    id: "ntt",
    title: "NTT (Nursery Teacher)",
    category: "Teaching",
    qualificationGroup: "ntt",
    icon: Users,
    qualifications: [
      "Bachelor's Degree (Graduation) with at least 50% marks from a recognized university.",
      "Diploma in Nursery Teacher Training (NTT) / Pre-School Education / Early Childhood Care and Education (ECCE) of at least two years duration from a recognized institution.",
    ],
  },
  {
    id: "it-teacher",
    title: "IT Teacher",
    category: "Specialist & Activity",
    qualificationGroup: "it-teacher",
    icon: Laptop,
    qualifications: [
      "At least 50% marks in aggregate in any of the following: MCA / B.Tech. (CSE/IT) / B.Sc. (Computer Science).",
    ],
  },
  {
    id: "pti",
    title: "PTI",
    category: "Specialist & Activity",
    qualificationGroup: "pti",
    icon: Trophy,
    qualifications: [
      "Bachelor's degree in Physical Education (B.P.Ed.) OR Graduate (any subject) with a diploma/certificate in Physical Education (e.g., D.P.Ed. / C.P.Ed.) OR Post-graduate in Physical Education (M.P.Ed.).",
    ],
  },
  {
    id: "art-craft-teacher",
    title: "Art & Craft Teacher",
    category: "Specialist & Activity",
    qualificationGroup: "art-craft",
    icon: Palette,
    qualifications: [
      "Bachelor's Degree / Diploma in Fine Arts / Visual Arts / Art & Craft from a recognized university/institution.",
    ],
  },
  {
    id: "librarian",
    title: "Librarian",
    category: "Specialist & Activity",
    qualificationGroup: "librarian",
    icon: Library,
    qualifications: [
      "Bachelor's Degree in Library Science (B.Lib. / B.Lib.I.Sc.) OR Graduate with a Diploma in Library Science from a recognized university/institution.",
    ],
  },
  {
    id: "clerk",
    title: "Clerk",
    category: "Administration",
    qualificationGroup: "clerk",
    icon: FileSpreadsheet,
    qualifications: [
      "Bachelor's Degree in any discipline (preferably B.Com.) from a recognized university.",
      "Proficiency in MS Office (Word, Excel), Tally, and typing in English and Hindi.",
    ],
  },
  {
    id: "caretaker",
    title: "Caretaker",
    category: "Support Staff",
    qualificationGroup: "caretaker",
    icon: ShieldCheck,
    qualifications: ["10th Pass."],
  },
  {
    id: "driver",
    title: "Driver",
    category: "Support Staff",
    qualificationGroup: "driver",
    icon: Bus,
    qualifications: [
      "10th Pass with a valid Commercial / Heavy Motor Vehicle (HMV/LMV) Driving License and relevant driving experience.",
    ],
  },
];

const CATEGORY_STYLES = {
  Administration: {
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    iconWrap: "bg-amber-50 text-amber-700 border-amber-200",
  },
  Teaching: {
    badge: "bg-blue-100 text-blue-800 border-blue-200",
    iconWrap: "bg-blue-50 text-blue-700 border-blue-200",
  },
  "Specialist & Activity": {
    badge: "bg-indigo-100 text-indigo-800 border-indigo-200",
    iconWrap: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  "Support Staff": {
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    iconWrap: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
};

const DOCUMENTS_REQUIRED = [
  "2 passport-size photographs.",
  "2 photocopies of Aadhaar Card.",
  "2 photocopies of 10th, 12th, Graduation / Other Master Degree, B.Ed., JBT / D.El.Ed. / NTT, TET / CTET, and Other Degree / Diploma.",
  "Experience certificate (if any).",
];

const SCHOOL_CONTACTS = [
  { label: "01792-292310", href: "tel:01792292310" },
  { label: "93174-27672", href: "tel:+919317427672" },
  { label: "80919-05962", href: "tel:+918091905962" },
];

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=D.A.V.+Subathu,+Kalyan,+Subathu,+Solan,+HP+173206";

const LAST_DATE_TO_APPLY = "31st December, 2026";

function groupJobsForTable(jobList) {
  const groups = [];
  for (const job of jobList) {
    const existing = groups.find(
      (g) => g.qualificationGroup === job.qualificationGroup
    );
    if (existing) {
      existing.jobs.push(job);
    } else {
      groups.push({
        qualificationGroup: job.qualificationGroup,
        category: job.category,
        qualifications: job.qualifications,
        jobs: [job],
      });
    }
  }
  return groups;
}

export default function VacanciesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("cards");
  const [selectedJob, setSelectedJob] = useState(null);

  const categories = useMemo(() => {
    const counts = JOBS.reduce((acc, job) => {
      acc[job.category] = (acc[job.category] || 0) + 1;
      return acc;
    }, {});

    return [
      { name: "All", count: JOBS.length },
      ...Object.keys(counts).map((name) => ({ name, count: counts[name] })),
    ];
  }, []);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JOBS.filter((job) => {
      const matchesCategory =
        selectedCategory === "All" || job.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        job.title.toLowerCase().includes(query) ||
        job.category.toLowerCase().includes(query) ||
        job.qualifications.some((q) => q.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const tableGroups = useMemo(
    () => groupJobsForTable(filteredJobs),
    [filteredJobs]
  );

  useEffect(() => {
    if (!selectedJob) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedJob(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedJob]);

  return (
    <div className="pb-12">
      <Head>
        <title>
          Vacancies &amp; Recruitment Notification - Devbhoomi Adarsh Vidyalaya,
          Subathu
        </title>
        <meta
          name="description"
          content="Recruitment notification, post-wise educational qualifications, selection process, and application instructions for Devbhoomi Adarsh Vidyalaya, Subathu."
        />
      </Head>

      {/* Hero Notification Banner */}
      <section className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white shadow-xl mb-10">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative px-6 py-10 md:px-12 md:py-14">
          <div className="max-w-4xl mx-auto text-center hero-stagger">
            <p
              style={{ "--delay": "0ms" }}
              className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-amber-300 mb-3"
            >
              Recruitment Notification
            </p>

            <h1
              style={{ "--delay": "0ms" }}
              className="text-3xl md:text-5xl font-bold tracking-tight mb-3"
            >
              Devbhoomi Adarsh Vidyalaya
            </h1>
            <p
              style={{ "--delay": "60ms" }}
              className="text-base md:text-lg text-blue-100 font-medium"
            >
              Subathu, Distt. Solan (H.P.)
            </p>
            <p
              style={{ "--delay": "90ms" }}
              className="text-sm md:text-base text-blue-200/90 mt-1"
            >
              Vill. Kalyan (Near Kainchi Mod), P.O. Subathu, Teh. Kasauli,
              Distt. Solan, HP-173206
            </p>

            {/* Key Notification Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 text-left">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wide mb-1">
                  <Calendar className="h-4 w-4" />
                  Last Date to Apply
                </div>
                <p className="text-base md:text-lg font-bold text-white">
                  Before {LAST_DATE_TO_APPLY}
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-blue-200 text-xs font-semibold uppercase tracking-wide mb-1">
                  <Briefcase className="h-4 w-4" />
                  Notified Positions
                </div>
                <p className="text-base md:text-lg font-bold text-white">
                  {JOBS.length} Posts Open
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-wide mb-1">
                  <Mail className="h-4 w-4" />
                  Apply Via
                </div>
                <p className="text-base md:text-lg font-bold text-white">
                  Email / WhatsApp &amp; Speed Post
                </p>
              </div>
            </div>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <a
                href="mailto:davsubathu@gmail.com?subject=Recruitment%20Application%20-%20Devbhoomi%20Adarsh%20Vidyalaya"
                className="btn-press inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md hover:bg-amber-300"
              >
                <Mail className="h-4 w-4" />
                Email Resume
              </a>
              <a
                href="https://wa.me/919317427672?text=Hello%2C%20I%20would%20like%20to%20apply%20for%20a%20vacancy%20at%20Devbhoomi%20Adarsh%20Vidyalaya%2C%20Subathu."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-600"
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href="#how-to-apply"
                className="btn-press inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                How to Apply
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Positions & Educational Qualifications Section */}
      <section className="px-2 md:px-4 mb-14" aria-labelledby="vacancies-heading">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <h2
              id="vacancies-heading"
              className="text-2xl md:text-3xl font-bold text-slate-900"
            >
              Vacant Posts &amp; Educational Qualifications
            </h2>
            <p className="text-slate-600 mt-1">
              Review post-wise eligibility criteria as per the official
              recruitment notification.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div
            className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm self-start md:self-auto"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                viewMode === "cards"
                  ? "bg-blue-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
              Cards
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${
                viewMode === "table"
                  ? "bg-blue-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Table2 className="h-4 w-4" />
              Notification Table
            </button>
          </div>
        </div>

        {/* Filter Pills & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition border ${
                    isActive
                      ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:text-blue-700"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search post or qualification..."
              aria-label="Search post or qualification"
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-slate-600 font-medium">
              No matching positions found for your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-3 text-sm font-semibold text-blue-700 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === "cards" ? (
          /* Card Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredJobs.map((job, index) => {
              const Icon = job.icon;
              const style =
                CATEGORY_STYLES[job.category] || CATEGORY_STYLES.Teaching;
              return (
                <motion.article
                  key={job.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.04, 0.3) }}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${style.badge}`}
                      >
                        {job.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {job.title}
                    </h3>

                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Educational Qualification
                    </p>
                    <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
                      {job.qualifications.map((item, qIndex) => (
                        <li key={qIndex} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedJob(job)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 transition"
                    >
                      View Full Details &amp; Apply
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* Official Notification Table View */
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-4 px-5 text-sm font-semibold uppercase tracking-wider w-1/3">
                      Post Name
                    </th>
                    <th className="py-4 px-5 text-sm font-semibold uppercase tracking-wider">
                      Educational Qualification
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {tableGroups.map((group) => {
                    const style =
                      CATEGORY_STYLES[group.category] ||
                      CATEGORY_STYLES.Teaching;
                    return (
                      <tr
                        key={group.qualificationGroup}
                        className="hover:bg-slate-50/80 transition-colors align-top"
                      >
                        <td className="py-4 px-5">
                          <span
                            className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold mb-2.5 ${style.badge}`}
                          >
                            {group.category}
                          </span>
                          <div className="flex flex-col items-start gap-1.5">
                            {group.jobs.map((job) => (
                              <button
                                key={job.id}
                                type="button"
                                onClick={() => setSelectedJob(job)}
                                className="text-left font-bold text-slate-900 hover:text-blue-700 hover:underline transition"
                              >
                                {job.title}
                              </button>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-sm text-slate-700 leading-relaxed">
                          {group.qualifications.length === 1 ? (
                            <p>{group.qualifications[0]}</p>
                          ) : (
                            <ul className="space-y-1.5">
                              {group.qualifications.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* How to Apply Section */}
      <section
        id="how-to-apply"
        className="px-2 md:px-4 mb-10 scroll-mt-6"
        aria-labelledby="how-to-apply-heading"
      >
        <div className="rounded-2xl border border-blue-200 bg-white p-6 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h2
                  id="how-to-apply-heading"
                  className="text-2xl font-bold text-slate-900"
                >
                  How to Apply
                </h2>
                <p className="text-sm text-slate-500">
                  Follow these instructions carefully before the closing date.
                </p>
              </div>
            </div>

            <p className="text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2 self-start md:self-auto">
              Submit before {LAST_DATE_TO_APPLY}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white mb-2">
                1
              </span>
              <h3 className="font-semibold text-slate-900 mb-1">
                Send Your Resume
              </h3>
              <p className="text-sm text-slate-600">
                Send your resume via Email (
                <a
                  href="mailto:davsubathu@gmail.com"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  davsubathu@gmail.com
                </a>
                ), WhatsApp, or Speed Post before{" "}
                <strong className="text-slate-900">{LAST_DATE_TO_APPLY}</strong>.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white mb-2">
                2
              </span>
              <h3 className="font-semibold text-slate-900 mb-1">
                Interview Intimation
              </h3>
              <p className="text-sm text-slate-600">
                The date of interview will be communicated through{" "}
                <strong className="text-slate-900">
                  email / WhatsApp and telephone
                </strong>{" "}
                information.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white mb-2">
                3
              </span>
              <h3 className="font-semibold text-slate-900 mb-1">
                Interview Application Form
              </h3>
              <p className="text-sm text-slate-600">
                Download the{" "}
                <strong className="text-slate-900">
                  Interview Application Form
                </strong>{" "}
                from{" "}
                <a
                  href="https://www.davsubathu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  www.davsubathu.com
                </a>{" "}
                and bring the filled form &amp; original certificates at the time
                of interview.
              </p>
            </div>
          </div>

          <p className="text-sm md:text-base text-slate-700 leading-relaxed bg-blue-50/60 border border-blue-100 rounded-xl p-4">
            Applicants should send their resume on the given email address{" "}
            <strong className="text-slate-900">davsubathu@gmail.com</strong> /
            WhatsApp &amp; Speed Post before{" "}
            <strong className="text-slate-900">{LAST_DATE_TO_APPLY}</strong>. The
            date of interview will be given through email / WhatsApp and
            telephone information. Applicants are directed to download the{" "}
            <strong className="text-slate-900">
              Interview Application Form
            </strong>{" "}
            which is available on the website of Devbhoomi Adarsh Vidyalaya (
            <a
              href="https://www.davsubathu.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 hover:underline"
            >
              https://www.davsubathu.com
            </a>
            ). Candidates are advised to bring the filled{" "}
            <strong className="text-slate-900">
              Interview Application Form
            </strong>{" "}
            &amp;{" "}
            <strong className="text-slate-900">Original Certificates</strong>{" "}
            for verification at the time of Interview.
          </p>
        </div>
      </section>

      {/* Selection Process & Documents Required Grid */}
      <section className="px-2 md:px-4 mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Selection Process */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <ClipboardList className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Selection Process
              </h2>
            </div>

            <p className="text-slate-700 leading-relaxed mb-4">
              Applicants are requested to fill in the{" "}
              <strong className="text-slate-900">
                Interview Application Form
              </strong>{" "}
              duly completing in all respects. The completed application form
              has to be submitted at the venue of the interview for verification
              along with{" "}
              <strong className="text-slate-900">original documents</strong>,{" "}
              <strong className="text-slate-900">
                one set of self-attested copies of requisite documents
              </strong>
              , and{" "}
              <strong className="text-slate-900">
                two recent passport-size photographs
              </strong>
              .
            </p>
            <p className="text-slate-700 leading-relaxed">
              Interview will be conducted and based on the{" "}
              <strong className="text-slate-900">
                credentials &amp; performance in the personal interview
              </strong>
              , the applicants will be shortlisted.
            </p>
          </div>

          {/* Documents Required for Interview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Documents Required for Interview
              </h2>
            </div>

            <ul className="space-y-3">
              {DOCUMENTS_REQUIRED.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-100 p-3.5 text-slate-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                  <span className="leading-relaxed">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* School Address Details */}
      <section className="px-2 md:px-4" aria-labelledby="school-address-heading">
        <div className="rounded-2xl bg-slate-900 text-white p-6 md:p-10 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-blue-300 text-sm font-semibold uppercase tracking-wider">
                <Building2 className="h-4 w-4" />
                School Address Details
              </div>

              <h2
                id="school-address-heading"
                className="text-2xl md:text-3xl font-bold"
              >
                Devbhoomi Adarsh Vidyalaya
              </h2>

              <div className="space-y-2.5 text-slate-200 pt-1">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    Vill. Kalyan (Near Kainchi Mod), P.O. Subathu, Teh. Kasauli,
                    Distt. Solan, HP-173206
                  </span>
                </p>

                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <Phone className="h-5 w-5 text-emerald-400 shrink-0" />
                  <span className="font-medium text-slate-300">
                    Contact No.:
                  </span>
                  {SCHOOL_CONTACTS.map((phone, index) => (
                    <span key={phone.label}>
                      <a
                        href={phone.href}
                        className="font-semibold text-white hover:text-amber-300 transition"
                      >
                        {phone.label}
                      </a>
                      {index < SCHOOL_CONTACTS.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>

                <p className="flex items-center gap-2.5">
                  <Mail className="h-5 w-5 text-blue-400 shrink-0" />
                  <span>
                    <span className="font-medium text-slate-300">Email: </span>
                    <a
                      href="mailto:davsubathu@gmail.com"
                      className="font-semibold text-white hover:text-amber-300 transition"
                    >
                      davsubathu@gmail.com
                    </a>
                  </span>
                </p>

                <p className="flex flex-wrap items-center gap-2.5">
                  <Globe className="h-5 w-5 text-indigo-300 shrink-0" />
                  <span>
                    <span className="font-medium text-slate-300">
                      Website:{" "}
                    </span>
                    <a
                      href="https://www.davsubathu.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-white hover:text-amber-300 transition"
                    >
                      www.davsubathu.com
                    </a>{" "}
                    <span className="text-slate-400">
                      (For more details please log on to our website:{" "}
                      www.davsubathu.com)
                    </span>
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-300 transition"
              >
                <MapPin className="h-4 w-4" />
                Find Us on Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 transition"
              >
                Visit Contact Page
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Job Details Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedJob(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-job-title"
          >
            <motion.div
              className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-white p-6 md:p-8 shadow-2xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <span
                className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold mb-3 ${
                  (
                    CATEGORY_STYLES[selectedJob.category] ||
                    CATEGORY_STYLES.Teaching
                  ).badge
                }`}
              >
                {selectedJob.category}
              </span>

              <h2
                id="modal-job-title"
                className="text-2xl md:text-3xl font-bold text-slate-900 mb-5 pr-8"
              >
                {selectedJob.title}
              </h2>

              <div className="mb-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Educational Qualification
                </h3>
                <ul className="space-y-2.5 text-slate-700 leading-relaxed">
                  {selectedJob.qualifications.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 mb-6 text-sm text-slate-700 space-y-2">
                <p>
                  <strong className="text-slate-900">How to Apply:</strong> Send
                  your resume to{" "}
                  <strong className="text-slate-900">
                    davsubathu@gmail.com
                  </strong>{" "}
                  / WhatsApp &amp; Speed Post before{" "}
                  <strong className="text-slate-900">
                    {LAST_DATE_TO_APPLY}
                  </strong>
                  .
                </p>
                <p>
                  <strong className="text-slate-900">At Interview:</strong>{" "}
                  Bring the filled Interview Application Form, original
                  documents, one set of self-attested copies, 2 photocopies of
                  Aadhaar Card &amp; academic/experience certificates, and 2
                  passport-size photographs.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:davsubathu@gmail.com?subject=${encodeURIComponent(
                    `Application for ${selectedJob.title} - Devbhoomi Adarsh Vidyalaya`
                  )}`}
                  className="btn-press inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <Mail className="h-4 w-4" />
                  Apply via Email
                </a>
                <a
                  href={`https://wa.me/919317427672?text=${encodeURIComponent(
                    `Hello, I am interested in applying for the post of ${selectedJob.title} at Devbhoomi Adarsh Vidyalaya, Subathu.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  Apply via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="btn-press inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 ml-auto"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
