import Head from "next/head";
import Link from "next/link";
import { ClipboardCheck, FileText, UserCheck, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import WhyChooseGrid from "@/components/WhyChooseGrid";
import CallToActionBanner from "@/components/CallToActionBanner";

const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Step 1: Application",
    description:
      "Connect with our school office or complete the enquiry process to initiate admission and ensure required documents are attached.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Step 2: Assessment",
    description:
      "Students attend an informal interaction or short assessment session so faculty can understand their readiness and learning needs.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "Step 3: Enrollment",
    description:
      "Complete the enrollment formalities by submitting the admission form, verification documents, and applicable fee details.",
    icon: UserCheck,
  },
];

const Admissions = () => {
  return (
    <>
      <Head>
        <title>Admissions — D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu</title>
        <meta
          name="description"
          content="Admissions open for Classes Nursery to 10 at D.A.V. Subathu. Review the 3-step admission process and contact our office."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        <PageHero
          eyebrow="Session 2026 · Classes Nursery to 10"
          title="Admissions Open at D.A.V. Subathu"
          subtitle="Join our vibrant learning community in Subathu. Applications and campus visit enquiries are open for the academic session."
          primaryAction={{ label: "Enquire Now", href: "/contact" }}
          secondaryAction={{
            label: "Fee Structure & Disclosures",
            href: "/mandatory-disclosure",
          }}
        />

        {/* Admission Process */}
        <section
          aria-labelledby="admission-process-heading"
          className="rounded-2xl md:rounded-3xl border border-slate-200 bg-slate-50/80 px-5 sm:px-8 md:px-10 py-10 md:py-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
                How to Enroll
              </p>
              <h2
                id="admission-process-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              >
                Admission Process
              </h2>
            </div>
            <Link
              href="/contact"
              className="btn-press inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 self-start md:self-auto"
            >
              Contact Admission Office
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADMISSION_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Reused Why Choose Grid from Homepage */}
        <WhyChooseGrid
          id="why-choose-admissions"
          heading="Why Choose Our School?"
        />

        <CallToActionBanner
          heading="Ready to Join Our School?"
          description="Reach out to our admissions desk to schedule a campus tour or submit an admission enquiry."
          primaryAction={{ label: "Apply / Contact Us", href: "/contact" }}
          secondaryAction={{ label: "Explore Facilities", href: "/infrastructure" }}
        />
      </div>
    </>
  );
};

export default Admissions;
