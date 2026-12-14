import Head from "next/head";
import PageHero from "@/components/PageHero";
import ParallaxPhoto from "@/components/ParallaxPhoto";
import CallToActionBanner from "@/components/CallToActionBanner";

const FACILITIES = [
  {
    title: "Modern Library",
    description:
      "A well-stocked library with thousands of books, reference volumes, and quiet study tables.",
    image: "/Library.png",
    alt: "Students reading in the D.A.V. Subathu Library",
    range: [-14, 14],
  },
  {
    title: "Advanced Science Labs",
    description:
      "Equipped laboratories for physics, chemistry, and biology to encourage hands-on experimentation.",
    image: "/Science Lab.png",
    alt: "Students performing experiments in the Science Lab",
    range: [14, -14],
  },
  {
    title: "Sports Ground",
    description:
      "Expansive outdoor courts and sports grounds for athletics, cricket, basketball, and team games.",
    image: "/sports.png",
    alt: "D.A.V. Subathu sports ground and student athletics",
    range: [-14, 14],
  },
  {
    title: "Computer Lab",
    description:
      "Dedicated computing workstations supporting digital literacy, coding, and practical IT skills.",
    image: "/Computer Lab.png",
    alt: "D.A.V. Subathu Computer Lab",
    range: [14, -14],
  },
  {
    title: "Interactive Activity Room",
    description:
      "Where fun meets learning—an open, cushioned space designed for creative play and group activities.",
    image: "/Activity Room.png",
    alt: "D.A.V. Subathu Interactive Activity Room",
    range: [-14, 14],
  },
  {
    title: "Music and Dance Room",
    description:
      "Equipped with musical instruments and floor space where rhythm, music, and cultural dance come alive.",
    image: "/Music Room.png",
    alt: "D.A.V. Subathu Music and Dance Room",
    range: [14, -14],
  },
];

const Infrastructure = () => {
  return (
    <>
      <Head>
        <title>Infrastructure — D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu</title>
        <meta
          name="description"
          content="Explore the library, science labs, computer lab, sports ground, activity room, and music room at D.A.V. Subathu."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        <PageHero
          eyebrow="Campus Facilities"
          title="Our Infrastructure"
          subtitle="Explore our learning spaces and campus facilities designed to foster curiosity, practical learning, and holistic development."
          primaryAction={{ label: "Schedule a Campus Visit", href: "/contact" }}
          secondaryAction={{ label: "Admissions", href: "/admissions" }}
        />

        <section aria-labelledby="facilities-heading">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
              Facilities Overview
            </p>
            <h2
              id="facilities-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Built for Learning &amp; Growth
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Modern classrooms, practical labs, reading rooms, and outdoor
              grounds across our Subathu campus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((facility) => (
              <article
                key={facility.title}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200 flex flex-col"
              >
                <ParallaxPhoto
                  src={facility.image}
                  alt={facility.alt}
                  range={facility.range}
                  className="aspect-[4/3] w-full rounded-xl mb-4"
                />
                <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                  {facility.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {facility.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <CallToActionBanner
          heading="Visit Our Campus in Subathu"
          description="Experience our classrooms, laboratories, and campus environment firsthand. Contact us to arrange a guided school visit."
        />
      </div>
    </>
  );
};

export default Infrastructure;
