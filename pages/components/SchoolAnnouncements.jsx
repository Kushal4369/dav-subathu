import React, { useState } from "react";
import Link from "next/link";
import { Megaphone, Pause, Play, ArrowUpRight, Calendar } from "lucide-react";

const announcements = [
  {
    id: "vacancies-2026",
    title: "Staff Recruitment Notification — Apply Before 31st December, 2026",
    date: "Deadline: 31-12-2026",
    href: "/vacancies-page",
    badge: "Recruitment",
  },
  {
    id: "annual-function-2026",
    title: "D.A.V. Subathu Annual Function 2026 Highlights & Photos",
    date: "01-11-2026",
    href: "#latest-happenings",
    badge: "Event",
  },
  {
    id: "academic-calendar-2026",
    title: "Academic Calendar 2026 (Official CBSE Schedule)",
    date: "Session 2026",
    href: "/pdfs/ACADEMIC%20CALENDAR%202026.pdf",
    external: true,
    badge: "Notice",
  },
  {
    id: 11,
    title: "National Sports Day Celebration",
    date: "29-08-2026",
  },
  {
    id: 10,
    title: "Independence Day Celebration",
    date: "15-08-2026",
  },
  {
    id: 9,
    title: "Mid Term Examination",
    date: "06-07-2026 to 18-07-2026",
  },
  {
    id: 8,
    title: "National Doctors' Day",
    date: "01-07-2026",
  },
  {
    id: 7,
    title: "International Yoga Day Celebration",
    date: "21-06-2026",
  },
  {
    id: 6,
    title: "World Environment Day",
    date: "05-06-2026",
  },
  {
    id: 5,
    title: "World No-Tobacco Day",
    date: "31-05-2026",
  },
  {
    id: 4,
    title: "School Council Election 2026-27",
    date: "23-05-2026",
  },
  {
    id: 3,
    title: "Mother's Day Celebration",
    date: "10-05-2026",
  },
  {
    id: 2,
    title: "World Athletics Day",
    date: "07-05-2026",
  },
  {
    id: 1,
    title: "Labour Day & Buddha Purnima",
    date: "01-05-2026",
  },
];

function NoticeItem({ item }) {
  const inner = (
    <div className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 border-l-4 border-l-blue-600 bg-white px-4 py-3 shadow-sm transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          {item.badge && (
            <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
              {item.badge}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Calendar className="h-3 w-3 text-slate-400" />
            {item.date}
          </span>
        </div>
        <h3 className="text-sm sm:text-[15px] font-semibold text-slate-800 group-hover:text-blue-700 leading-snug">
          {item.title}
        </h3>
      </div>
      {item.href && (
        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </div>
  );

  if (item.href && item.external) {
    return (
      <div className="pb-3">
        <a href={item.href} target="_blank" rel="noopener noreferrer" className="block">
          {inner}
        </a>
      </div>
    );
  }

  if (item.href) {
    return (
      <div className="pb-3">
        <Link href={item.href} className="block">
          {inner}
        </Link>
      </div>
    );
  }

  return <div className="pb-3">{inner}</div>;
}

const SchoolAnnouncements = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Megaphone className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Latest Announcements
            </h2>
            <p className="text-xs text-slate-500">
              Hover or pause to read and scroll notices
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          aria-label={isPaused ? "Resume announcement scroll" : "Pause announcement scroll"}
          className="btn-press inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 shadow-sm"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      <div
        className={`notices-container relative h-72 rounded-xl pr-1 ${
          isPaused ? "overflow-y-auto overscroll-contain" : "overflow-hidden"
        }`}
      >
        <div
          className={isPaused ? "" : "notices-track"}
          data-paused={isPaused ? "true" : "false"}
        >
          <div>
            {announcements.map((item) => (
              <NoticeItem key={item.id} item={item} />
            ))}
          </div>
          {!isPaused && (
            <div aria-hidden="true">
              {announcements.map((item) => (
                <NoticeItem key={`${item.id}-dup`} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SchoolAnnouncements;
