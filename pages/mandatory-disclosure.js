import { useMemo, useState } from "react";
import Head from "next/head";
import { ExternalLink, FileText, Search, ShieldCheck, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import CallToActionBanner from "@/components/CallToActionBanner";

const FEATURED_DOCUMENTS = [
  {
    title: "Affiliation Letter",
    description: "Official CBSE affiliation letter for D.A.V. Subathu (Affiliation No. 630374).",
    href: "/pdfs/Affiliation Letter.pdf",
  },
  {
    title: "Mandatory Disclosure Details (SARAS)",
    description: "Complete CBSE SARAS mandatory public disclosure document.",
    href: "/pdfs/Mandatory Disclosure Details.pdf",
  },
];

const DISCLOSURE_DOCUMENTS = [
  {
    title: "Society Registration Certificate & Memorandum",
    href: "/pdfs/society registration certificate and memoredum of association.pdf",
  },
  {
    title: "No Objection Certificate (NOC)",
    href: "/pdfs/Non objection certificate.pdf",
  },
  {
    title: "Recognition Certificate",
    href: "/pdfs/Recognition  certificate.pdf",
  },
  {
    title: "Affidavit of Non-Proprietary Character",
    href: "/pdfs/Affidavit of non proprietary character.pdf",
  },
  {
    title: "Non-Proprietary Character Certificate",
    href: "/pdfs/Non proprietary Character 001.pdf",
  },
  {
    title: "School Managing Committee",
    href: "/pdfs/School managing committee.pdf",
  },
  {
    title: "Academic Calendar 2026",
    href: "/pdfs/ACADEMIC CALENDAR 2026.pdf",
  },
  {
    title: "Academic Calendar 2025-26",
    href: "/pdfs/Academic calendar 2025-26.pdf",
  },
  {
    title: "Enrollment of Students",
    href: "/pdfs/Enrollment of students.pdf",
  },
  {
    title: "Staff Statement",
    href: "/pdfs/staff statement.pdf",
  },
  {
    title: "Teacher Details",
    href: "/pdfs/TeacherDetails.pdf",
  },
  {
    title: "Safe Drinking Water & Sanitation Certificate",
    href: "/pdfs/water and sanitation certificate.pdf",
  },
  {
    title: "Safe Drinking Water Certificate",
    href: "/pdfs/Safe drinking water certificate.pdf",
  },
  {
    title: "Sanitation Certificate",
    href: "/pdfs/sanitation certificate.pdf",
  },
  {
    title: "Water Sample Test Report",
    href: "/pdfs/water sample test report 001.pdf",
  },
  {
    title: "Fire Safety Certificate",
    href: "/pdfs/Fire safety certificate.pdf",
  },
  {
    title: "Building Safety Certificate",
    href: "/pdfs/Building safety certificate.pdf",
  },
  {
    title: "Certificate of Land",
    href: "/pdfs/Certificate of land.pdf",
  },
  {
    title: "Rent Deed Endorsement",
    href: "/pdfs/Rent Deed Endorsement.pdf",
  },
  {
    title: "List of PTA Members",
    href: "/pdfs/List of PTA members.pdf",
  },
  {
    title: "Infrastructure Details",
    href: "/pdfs/Infrastructure Details.pdf",
  },
  {
    title: "Fee Structure",
    href: "/pdfs/fee structure.pdf",
  },
  {
    title: "Self Certification",
    href: "/pdfs/Self Certification.pdf",
  },
  {
    title: "Certificate of Renewal of School (2025)",
    href: "/pdfs/Renewal2025.pdf",
  },
];

const MandatoryDisclosure = () => {
  const [query, setQuery] = useState("");

  const filteredDocuments = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISCLOSURE_DOCUMENTS;
    return DISCLOSURE_DOCUMENTS.filter((doc) =>
      doc.title.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <Head>
        <title>
          Mandatory Disclosure — D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu
        </title>
        <meta
          name="description"
          content="Official CBSE mandatory public disclosures, affiliation records, safety certificates, fee structure, and academic documents for D.A.V. Subathu."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        <PageHero
          eyebrow="CBSE Compliance · Affiliation No. 630374"
          title="Mandatory Public Disclosure"
          subtitle="As per CBSE guidelines, official institutional certificates, safety clearances, academic calendars, and committee records are accessible below."
          primaryAction={{
            label: "Code of Conduct & Safe Campus",
            href: "/code-of-conduct",
          }}
          secondaryAction={{
            label: "Contact School Office",
            href: "/contact",
          }}
        />

        {/* Featured Disclosures */}
        <section aria-labelledby="featured-disclosures-heading">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
              Primary Records
            </p>
            <h2
              id="featured-disclosures-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Affiliation &amp; SARAS Disclosure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_DOCUMENTS.map((doc) => (
              <div
                key={doc.title}
                className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {doc.description}
                    </p>
                  </div>
                </div>
                <a
                  href={encodeURI(doc.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center justify-center gap-2 shrink-0 rounded-xl bg-blue-700 hover:bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
                >
                  View PDF
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* All Statutory Documents */}
        <section
          aria-labelledby="important-documents-heading"
          className="rounded-2xl md:rounded-3xl border border-slate-200 bg-slate-50/80 px-5 sm:px-8 md:px-10 py-10 md:py-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
                Official Certificates &amp; Statements
              </p>
              <h2
                id="important-documents-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
              >
                Important Documents
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter documents..."
                aria-label="Filter disclosure documents"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {filteredDocuments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-slate-600 font-medium">
                No disclosure documents match &ldquo;{query}&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDocuments.map((doc) => (
                <div
                  key={doc.href}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between gap-4 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <FileText className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
                    <h3 className="text-sm sm:text-base font-semibold text-slate-800 leading-snug">
                      {doc.title}
                    </h3>
                  </div>
                  <a
                    href={encodeURI(doc.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-1.5 shrink-0 rounded-lg bg-blue-50 hover:bg-blue-700 text-blue-700 hover:text-white border border-blue-200 hover:border-blue-700 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    PDF
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>

        <CallToActionBanner
          heading="Need Additional Information?"
          description="If you require clarification on any public disclosure document or school policy, please contact our office."
          primaryAction={{ label: "Contact School Office", href: "/contact" }}
          secondaryAction={{ label: "View Admissions", href: "/admissions" }}
        />
      </div>
    </>
  );
};

export default MandatoryDisclosure;
