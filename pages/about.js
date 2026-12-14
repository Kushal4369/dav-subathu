import Head from "next/head";
import { Compass, HeartHandshake, ShieldCheck, Target, Award } from "lucide-react";
import PageHero from "@/components/PageHero";
import CallToActionBanner from "@/components/CallToActionBanner";
import Management from "./components/Management";

const CORE_VALUES = [
  {
    title: "Integrity",
    description:
      "We uphold honesty, fairness, and strong moral principles in everything we do.",
    icon: ShieldCheck,
  },
  {
    title: "Excellence",
    description:
      "We strive for steady growth and high standards in academics, co-curriculars, and character.",
    icon: Award,
  },
  {
    title: "Inclusivity",
    description:
      "We welcome diversity and nurture a respectful, supportive environment for every student.",
    icon: HeartHandshake,
  },
];

const About = () => {
  return (
    <>
      <Head>
        <title>About Us — D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu</title>
        <meta
          name="description"
          content="Learn about the mission, vision, core values, school motto, and leadership at D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        <PageHero
          eyebrow="About Our Institution"
          title="About D.A.V. Subathu"
          subtitle="Learn about our educational mission, core values, school motto, and the dedicated leadership guiding Devbhoomi Adarsh Vidyalaya."
          image={{
            src: "/Academic_Excellence.jpg",
            alt: "D.A.V. Subathu students and faculty",
          }}
          facts={[
            { label: "Affiliation", value: "CBSE No. 630374" },
            { label: "Established", value: "2023" },
            {
              label: "Motto",
              value: "Satyamev Jayate",
              highlight: true,
              spanFullOnMobile: true,
            },
          ]}
        />

        {/* Mission, Vision & Motto */}
        <section aria-labelledby="mission-vision-heading" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
                  <Target className="h-5 w-5" />
                </div>
                <h2
                  id="mission-vision-heading"
                  className="text-2xl font-bold text-slate-900"
                >
                  Our Mission
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                To provide a nurturing and stimulating environment where students
                can achieve their fullest potential, academically and personally.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
                  <Compass className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Our Vision</h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                To empower young minds to lead, innovate, and contribute
                positively to the world.
              </p>
            </article>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 px-6 py-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1">
              Our Motto
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              &ldquo;Satyamev Jayate&rdquo;
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Guided by Dedication, Determination, and Discipline
            </p>
          </div>
        </section>

        {/* Core Values */}
        <section aria-labelledby="core-values-heading">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
              Guiding Principles
            </p>
            <h2
              id="core-values-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <article
                  key={value.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 border border-blue-200 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Leadership Messages */}
        <section
          aria-labelledby="leadership-heading"
          className="rounded-2xl md:rounded-3xl border border-slate-200 bg-slate-50/80 px-5 sm:px-8 md:px-10 py-10 md:py-12"
        >
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
              School Leadership
            </p>
            <h2
              id="leadership-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Messages from Management
            </h2>
          </div>
          <Management />
        </section>

        <CallToActionBanner />
      </div>
    </>
  );
};

export default About;
