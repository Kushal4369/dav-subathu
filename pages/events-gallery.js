import Head from "next/head";
import YouTube from "react-youtube";
import PageHero from "@/components/PageHero";
import LatestHappenings from "./components/LatestHappenings";
import Timeline from "./components/Timeline";
import CallToActionBanner from "@/components/CallToActionBanner";

function VideoEmbed({ videoId, title }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm">
      <YouTube
        videoId={videoId}
        title={title}
        className="h-full w-full"
        iframeClassName="h-full w-full"
        opts={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

const timelineData = [
  {
    title: "First Day of School 2026",
    content: <VideoEmbed videoId="yHEjtJmKQoI" title="First Day of School 2026" />,
  },
  {
    title: "Annual Function 2025",
    content: <VideoEmbed videoId="i7TeVTcpma0" title="Annual Function 2025" />,
  },
  {
    title: "Mother's Day Celebration",
    content: <VideoEmbed videoId="CMratrmkEtE" title="Mother's Day Celebration" />,
  },
  {
    title: "Dussehra Activity",
    content: <VideoEmbed videoId="UBx7wxwadas" title="Dussehra Activity" />,
  },
  {
    title: "Sports Day",
    content: <VideoEmbed videoId="zW8hM8IlVw4" title="Sports Day" />,
  },
  {
    title: "Annual Function Photos",
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          "Photo 1.JPG",
          "Photo 2.JPG",
          "Photo 3.JPG",
          "Photo 4.JPG",
          "Photo 5.JPG",
          "Photo 6.JPG",
        ].map((key, idx) => (
          <div
            key={key}
            className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm"
          >
            <img
              src={`/annual-function/${key}`}
              alt={`D.A.V. Subathu Annual Function highlight ${idx + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Pot Decoration Activity",
    content: (
      <div className="aspect-[4/3] max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
        <img
          src="/recent-activities/pot decoration.jpg"
          alt="Students creating decorated earthen pots"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
  {
    title: "Rangoli Activity",
    content: (
      <div className="aspect-[4/3] max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
        <img
          src="/recent-activities/rangoli.jpg"
          alt="Students making colorful floor rangoli"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    ),
  },
];

const EventsGallery = () => (
  <>
    <Head>
      <title>Events Gallery — D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu</title>
      <meta
        name="description"
        content="Browse photos and video highlights from Annual Functions, cultural festivals, excursions, and campus life at D.A.V. Subathu."
      />
    </Head>

    <div className="space-y-12 md:space-y-16 pb-10">
      <PageHero
        eyebrow="Campus Life & Celebrations"
        title="Events Gallery"
        subtitle="Explore highlights from our Annual Function 2026, heritage visits, cultural festivals, and student performances."
        primaryAction={{ label: "Upcoming Events", href: "/events" }}
        secondaryAction={{ label: "Admissions", href: "/admissions" }}
        image={{
          src: "/assets/events-gallery-header.jpg",
          alt: "Award presentation during D.A.V. Subathu celebration",
        }}
      />

      {/* Reused Interactive Happenings Carousel from Homepage */}
      <LatestHappenings />

      <Timeline data={timelineData} />

      <CallToActionBanner />
    </div>
  </>
);

export default EventsGallery;
