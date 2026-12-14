import Head from "next/head";
import PageHero from "@/components/PageHero";
import CallToActionBanner from "@/components/CallToActionBanner";
import EventsCalendar from "./components/EventsCalendar";
import SchoolAnnouncements from "./components/SchoolAnnouncements";
import LatestHappenings from "./components/LatestHappenings";

export default function Events() {
  return (
    <>
      <Head>
        <title>Upcoming Events — D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu</title>
        <meta
          name="description"
          content="Explore the D.A.V. Subathu academic calendar, upcoming school programs, and recent campus celebrations."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        <PageHero
          eyebrow="School Schedule"
          title="Upcoming Events & Calendar"
          subtitle="Stay informed on school programs, examination dates, celebrations, and the official 2026 academic schedule."
          primaryAction={{
            label: "Academic Calendar 2026 (PDF)",
            href: "/pdfs/ACADEMIC%20CALENDAR%202026.pdf",
            external: true,
          }}
          secondaryAction={{
            label: "Browse Events Gallery",
            href: "/events-gallery",
          }}
          image={{
            src: "/assets/events-gallery-header.jpg",
            alt: "D.A.V. Subathu celebration stage",
          }}
        />

        <section aria-label="Calendar and notices">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5">
              <EventsCalendar />
            </div>
            <div className="lg:col-span-7">
              <SchoolAnnouncements />
            </div>
          </div>
        </section>

        <LatestHappenings />

        <CallToActionBanner />
      </div>
    </>
  );
}
