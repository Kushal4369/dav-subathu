const WHY_CHOOSE_ITEMS = [
  {
    title: "Academic Excellence",
    description:
      "A structured CBSE curriculum designed to build strong conceptual foundations, curiosity, and critical thinking.",
    image: "/Academic_Excellence.jpg",
    alt: "D.A.V. Subathu students and faculty in uniform on campus",
  },
  {
    title: "Extracurricular Activities",
    description:
      "From athletics and Taekwondo to cultural dances, music, and art, students grow through active campus participation.",
    image: "/annual-function/Photo 3.JPG",
    alt: "D.A.V. Subathu student performing Taekwondo during Annual Function",
  },
  {
    title: "Expert & Dedicated Teachers",
    description:
      "Experienced, caring educators who mentor every student closely in academics, discipline, and values.",
    image: "/Expert_teachers.jpeg",
    alt: "D.A.V. Subathu faculty and leadership team",
  },
];

export default function WhyChooseGrid({
  id = "explore",
  eyebrow = "Core Pillars",
  heading = "Why Choose D.A.V. Subathu?",
  subheading = "A supportive campus environment combining CBSE academics, co-curricular confidence, and experienced mentorship.",
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <div className="text-center max-w-2xl mx-auto mb-8">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            {eyebrow}
          </p>
        )}
        <h2
          id={`${id}-heading`}
          className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
        >
          {heading}
        </h2>
        <p className="mt-2 text-slate-600 text-sm sm:text-base">{subheading}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {WHY_CHOOSE_ITEMS.map((item) => (
          <article
            key={item.title}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-blue-200 flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 mb-4">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1.5">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
