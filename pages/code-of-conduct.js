import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  AlertTriangle,
  Ban,
  BookOpen,
  CheckCircle2,
  CigaretteOff,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Mail,
  Phone,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CallToActionBanner from "@/components/CallToActionBanner";

const STAKEHOLDER_TABS = [
  { id: "all", label: "All Codes" },
  { id: "students", label: "Students" },
  { id: "staff", label: "Teachers & Staff" },
  { id: "parents", label: "Parents & Guardians" },
];

const STAKEHOLDER_CODES = [
  {
    id: "students",
    title: "Code of Conduct for Students",
    subtitle:
      "Guided by Dedication, Determination, and Discipline across academics and campus life.",
    icon: GraduationCap,
    accent: "bg-blue-50 text-blue-700 border-blue-200",
    rules: [
      "Maintain punctuality for morning assembly and classes, and meet CBSE's minimum 75% attendance requirement unless exempted on documented medical grounds.",
      "Wear the prescribed neat school uniform with the student identity card on all instructional days, school events, and excursions.",
      "Uphold strict academic integrity; cheating, plagiarism, or unfair means during assessments and examinations is strictly prohibited.",
      "Treat teachers, non-teaching staff, classmates, and visitors with courtesy and respect; refrain from abusive language, fighting, or disruptive conduct.",
      "Protect school property, classrooms, furniture, library books, and science/computer equipment; deliberate damage incurs restitution.",
      "Do not bring mobile phones, smartwatches with communication features, cameras, sharp objects, or expensive valuables onto campus without written authorization.",
      "Keep the campus clean, green, and plastic-conscious, and participate sincerely in sports, SEWA, and co-curricular programs.",
    ],
  },
  {
    id: "staff",
    title: "Code of Conduct for Teachers & Staff",
    subtitle:
      "Aligned with CBSE Affiliation Bye-Laws (Service Rules, Duties & Professional Ethics).",
    icon: BookOpen,
    accent: "bg-amber-50 text-amber-800 border-amber-200",
    rules: [
      "Demonstrate punctuality, thorough lesson preparation, fair and transparent evaluation, and commitment to student well-being.",
      "Maintain a safe, fear-free classroom strictly free from corporal punishment, physical intimidation, or verbal humiliation (prohibited under RTE Act & CBSE norms).",
      "Refrain from conducting private or commercial tuitions for school students and avoid any personal financial dealings with students or parents.",
      "Strictly uphold examination integrity and institutional confidentiality regarding question papers, student records, and official board matters.",
      "Never possess or consume tobacco, alcohol, or intoxicants anywhere on school premises, on field trips, or while on school transport duty.",
      "Promote secular, inclusive values free from caste, gender, communal, or regional bias, and fulfill mandatory child-safety reporting duties under POCSO.",
    ],
  },
  {
    id: "parents",
    title: "Guidelines for Parents & Guardians",
    subtitle:
      "Collaborative home-school partnership through the Parent-Teacher Association (PTA).",
    icon: Users,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    rules: [
      "Ensure children arrive on time, attend regularly, wear clean uniforms, and complete daily learning tasks.",
      "Participate actively in Parent-Teacher Meetings (PTMs), annual orientation programs, and PTA initiatives.",
      "Keep the school office updated with accurate emergency phone numbers, residential address, and relevant medical information.",
      "Follow official appointment and gate-pass procedures when visiting campus; avoid entering classrooms during teaching hours without prior permission.",
      "Raise concerns or grievances respectfully through the Principal or official school communication channels rather than disruptive confrontations.",
      "Cooperate with transport safety norms and ensure students do not carry prohibited gadgets, cash, or restricted items to school.",
    ],
  },
];

const ANTI_TOBACCO_MEASURES = [
  {
    title: "100% Tobacco & Smoke-Free Campus",
    description:
      "Use, possession, or promotion of cigarettes, bidis, gutkha, pan masala, khaini, e-cigarettes/vapes, alcohol, or narcotics is strictly banned inside classrooms, corridors, grounds, staff rooms, and school buses for all students, staff, drivers, and visitors.",
  },
  {
    title: "100-Yard Buffer Zone (COTPA Section 6)",
    description:
      "Under Section 6 of COTPA 2003, sale of tobacco products to minors under 18 years and sale within 100 yards (approx. 91 meters) of the school boundary are illegal. Any shop violating the buffer is reported to local Panchayat, municipal, and police authorities.",
  },
  {
    title: "Mandatory Signage & Tobacco Monitors",
    description:
      "Clear 'Tobacco-Free Educational Institution' and 'No Tobacco Within 100 Yards' signages are displayed at the main gate and perimeter alongside National Quitline details, overseen by designated faculty and student Tobacco Monitors.",
  },
  {
    title: "Awareness Pledges & Counseling",
    description:
      "Regular anti-tobacco pledges, assembly talks, World No-Tobacco Day (31st May) programs, and Tobacco-Free Youth awareness drives educate students on health risks, supported by counseling and statutory enforcement.",
  },
];

const SAFETY_PILLARS = [
  {
    title: "Anti-Bullying & Anti-Ragging (CBSE Circulars)",
    icon: ShieldAlert,
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
    points: [
      "Zero tolerance for physical, verbal, emotional, social exclusion, or relational bullying anywhere on campus or during school travel.",
      "An active Anti-Bullying Committee comprising school leadership, faculty, and PTA representation reviews complaints promptly and confidentially.",
      "Both victims and bystanders are encouraged to report incidents safely without fear of retaliation, supported by student counseling and parent engagement.",
    ],
  },
  {
    title: "Child Protection (POCSO Act, 2012)",
    icon: HeartHandshake,
    accent: "bg-rose-50 text-rose-700 border-rose-200",
    points: [
      "Strict compliance with the Protection of Children from Sexual Offences (POCSO) Act, 2012 and CBSE child safety guidelines.",
      "Mandatory police background verification for all teaching, administrative, support, and transport personnel.",
      "Age-appropriate student awareness on personal safety ('safe and unsafe touch') and mandatory legal reporting under Sections 19 & 21 to Police/CWC—never concealed via informal inquiry.",
    ],
  },
  {
    title: "Cyber Safety & Digital Conduct (CBSE / NCPCR)",
    icon: Laptop,
    accent: "bg-cyan-50 text-cyan-800 border-cyan-200",
    points: [
      "Responsible use of school computer labs, digital classrooms, and official school/parent communication groups solely for educational purposes.",
      "Zero tolerance for cyberbullying, trolling, impersonation, phishing, or capturing and sharing unauthorized photos, audio, or videos of students or staff.",
      "Digital citizenship awareness on privacy, strong passwords, and safe online conduct; serious cyber incidents are reported via the National Cyber Crime Portal (1930).",
    ],
  },
  {
    title: "Restorative & Fair Disciplinary Process",
    icon: Scale,
    accent: "bg-amber-50 text-amber-800 border-amber-200",
    points: [
      "Progressive, age-appropriate guidance: counseling and mentor warning → parent consultation and written undertaking → Disciplinary Committee review.",
      "All staff service conduct matters follow due process under CBSE Affiliation Bye-Laws through the School Management Committee (SMC).",
      "Clear fire, building, safe drinking water, and sanitation standards are maintained and published under Mandatory Disclosure.",
    ],
  },
];

const HELPLINES = [
  {
    name: "National Tobacco Quitline",
    number: "1800-11-2356",
    detail: "Toll-free counseling & ToFEI support",
  },
  {
    name: "CHILDLINE India",
    number: "1098",
    detail: "24x7 emergency child protection helpline",
  },
  {
    name: "National Cyber Crime Helpline",
    number: "1930",
    detail: "Report online harassment at cybercrime.gov.in",
  },
  {
    name: "Emergency Police / Medical",
    number: "112",
    detail: "Immediate statutory emergency response",
  },
];

const QUICK_JUMP = [
  { label: "Stakeholder Codes", href: "#stakeholder-codes" },
  { label: "Anti-Tobacco (ToFEI)", href: "#anti-tobacco" },
  { label: "Child & Cyber Safety", href: "#safety-policies" },
  { label: "Reporting & Helplines", href: "#reporting-helplines" },
];

export default function CodeOfConductPage() {
  const [activeTab, setActiveTab] = useState("all");

  const visibleCodes =
    activeTab === "all"
      ? STAKEHOLDER_CODES
      : STAKEHOLDER_CODES.filter((item) => item.id === activeTab);

  return (
    <>
      <Head>
        <title>
          Code of Conduct &amp; Safe Campus Policy — D.A.V. (Devbhoomi Adarsh
          Vidyalaya), Subathu
        </title>
        <meta
          name="description"
          content="CBSE-aligned Code of Conduct for students, teachers, and parents, plus ToFEI Anti-Tobacco (COTPA 2003), Anti-Bullying, POCSO, and Cyber Safety policies at D.A.V. Subathu."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        <PageHero
          eyebrow="CBSE Guidelines & Campus Policies · Affiliation No. 630374"
          title="Code of Conduct & Safe Campus Policy"
          subtitle="Institutional standards for student discipline, teacher ethics, parent partnership, Tobacco-Free Educational Institution (ToFEI) compliance, child protection, and cyber safety at D.A.V. Subathu."
          primaryAction={{
            label: "Mandatory Disclosures",
            href: "/mandatory-disclosure",
          }}
          secondaryAction={{
            label: "Contact School Office",
            href: "/contact",
          }}
          facts={[
            { label: "Governance", value: "CBSE Affiliation Bye-Laws" },
            { label: "Anti-Tobacco", value: "ToFEI & COTPA 2003 (100 Yards)" },
            {
              label: "Child Safety",
              value: "POCSO & Anti-Bullying Zero Tolerance",
              highlight: true,
              spanFullOnMobile: true,
            },
          ]}
        />

        {/* Quick Jump Links */}
        <nav
          aria-label="Policy sections"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-3"
        >
          <span className="px-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Jump to:
          </span>
          {QUICK_JUMP.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="btn-press rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 1. Stakeholder Code of Conduct */}
        <section
          id="stakeholder-codes"
          aria-labelledby="stakeholder-codes-heading"
          className="scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
                CBSE Affiliation Bye-Laws
              </p>
              <h2
                id="stakeholder-codes-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              >
                Code of Conduct &amp; Responsibilities
              </h2>
              <p className="mt-1.5 text-slate-600 text-sm sm:text-base max-w-2xl">
                Shared standards of integrity, respect, and discipline expected
                from every member of our school community.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter code of conduct by stakeholder"
            >
              {STAKEHOLDER_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-pressed={isActive}
                    className={`btn-press rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "border-blue-700 bg-blue-700 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleCodes.length === 1 ? "max-w-4xl" : "lg:grid-cols-3"
            }`}
          >
            {visibleCodes.map((section) => {
              const Icon = section.icon;
              return (
                <article
                  key={section.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col"
                >
                  <div className="flex items-start gap-3 mb-4 pb-4 border-b border-slate-100">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${section.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {section.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {section.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    {section.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600 mt-1" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* 2. Anti-Tobacco & Substance-Free Campus (ToFEI / COTPA 2003) */}
        <section
          id="anti-tobacco"
          aria-labelledby="anti-tobacco-heading"
          className="scroll-mt-24 rounded-2xl md:rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/80 via-white to-amber-50/50 px-5 sm:px-8 md:px-10 py-10 md:py-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-rose-200/70">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-700 mb-1.5">
                ToFEI &amp; COTPA Act, 2003 Compliance
              </p>
              <h2
                id="anti-tobacco-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 border border-rose-200">
                  <CigaretteOff className="h-5 w-5" />
                </span>
                Anti-Tobacco &amp; Substance-Free Campus Policy
              </h2>
              <p className="mt-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                In accordance with CBSE circulars and the Ministry of Health
                &amp; Family Welfare&apos;s{" "}
                <strong className="text-slate-900">
                  Tobacco-Free Educational Institution (ToFEI)
                </strong>{" "}
                guidelines, D.A.V. Subathu strictly enforces a tobacco-, smoke-,
                alcohol-, and drug-free campus.
              </p>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-white px-5 py-4 shadow-sm shrink-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">
                National Tobacco Quitline
              </p>
              <p className="text-2xl font-extrabold text-slate-900 mt-0.5 tabular-nums">
                1800-11-2356
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Displayed at school gate &amp; 100-yard zone
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
            {ANTI_TOBACCO_MEASURES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-rose-200/80 bg-white p-5 sm:p-6 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700 border border-rose-200 mt-0.5">
                    <Ban className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/80 px-5 py-4 flex items-start gap-3 text-sm text-amber-950">
            <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Zero-Tolerance Enforcement:</strong> Bringing or using
              tobacco, e-cigarettes, vapes, pan masala, gutkha, alcohol, or
              intoxicating substances on campus or during school excursions
              invites immediate parent notification, mandatory counseling,
              statutory spot fines under COTPA where applicable, and strict
              disciplinary action.
            </p>
          </div>
        </section>

        {/* 3. Child Safety, Anti-Bullying, POCSO & Cyber Conduct */}
        <section
          id="safety-policies"
          aria-labelledby="safety-policies-heading"
          className="scroll-mt-24"
        >
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
              Student Welfare &amp; Statutory Safeguards
            </p>
            <h2
              id="safety-policies-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Anti-Bullying, Child Protection &amp; Cyber Safety
            </h2>
            <p className="mt-1.5 text-slate-600 text-sm sm:text-base max-w-2xl">
              Safeguards mandated by CBSE safety circulars, NCPCR, and the POCSO
              Act to protect every child physically, emotionally, and online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAFETY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${pillar.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    {pillar.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Reporting Desk & National Helplines */}
        <section
          id="reporting-helplines"
          aria-labelledby="reporting-helplines-heading"
          className="scroll-mt-24 rounded-2xl md:rounded-3xl border border-slate-200 bg-slate-50/80 px-5 sm:px-8 md:px-10 py-10 md:py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
                Confidential Grievance &amp; Safety Desk
              </p>
              <h2
                id="reporting-helplines-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mb-3"
              >
                Reporting &amp; Support Channels
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Any concern regarding bullying, campus safety, child protection,
                tobacco-zone violations, or digital misconduct can be reported
                directly and confidentially to the Principal&apos;s Office or
                the School Child Safety &amp; Anti-Bullying Committee.
              </p>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-blue-700" />
                  D.A.V. Subathu Safety &amp; Grievance Office
                </div>
                <p className="text-xs text-slate-600">
                  Supervised by Principal Mr. Naresh Jamwal &amp; School
                  Managing Committee
                </p>
                <div className="pt-1 space-y-2 text-sm">
                  <a
                    href="tel:01792292310"
                    className="flex items-center gap-2 font-semibold text-blue-700 hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    01792-292310 / +91 93174-27672
                  </a>
                  <a
                    href="mailto:davsubathu@gmail.com"
                    className="flex items-center gap-2 font-semibold text-blue-700 hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    davsubathu@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HELPLINES.map((helpline) => (
                <div
                  key={helpline.name}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {helpline.name}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
                      {helpline.number}
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    {helpline.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CallToActionBanner
          heading="Questions on School Policies or Student Welfare?"
          description="Reach out to our Principal's office or view our official CBSE statutory disclosures and safety certificates."
          primaryAction={{ label: "Contact School Office", href: "/contact" }}
          secondaryAction={{
            label: "Mandatory Disclosures",
            href: "/mandatory-disclosure",
          }}
        />
      </div>
    </>
  );
}
