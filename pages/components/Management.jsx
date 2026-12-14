import React from "react";

const LEADERS = [
  {
    name: "Mr. Yashpal Thakur",
    role: "Chairman",
    image: "/Yashpal Thakur.png",
    alt: "Mr. Yashpal Thakur, Chairman of D.A.V. Subathu",
    paragraphs: [
      "Dear Students, Parents, and Staff,",
      "It is my privilege to extend a warm welcome to each one of you to D.A.V. (Devbhoomi Adarsh Vidyalaya) Subathu. As the Chairman of this esteemed institution, I am delighted to share my thoughts and aspirations for our school. We believe in fostering a nurturing and inclusive environment where every student is encouraged to explore their potential, discover their passions, and reach for excellence.",
      "Our primary goal is to provide a holistic education that focuses not only on academic achievement but also on overall character development—instilling values such as respect, integrity, and compassion. Our dedicated team of educators is committed to guiding our students with modern teaching methodologies, strong facilities, and a well-rounded curriculum.",
      "I am confident that with the collective efforts of our students, parents, and staff, D.A.V. Subathu will continue to shine as a center of excellence in education. I look forward to a successful and fulfilling academic year and always welcome your valuable feedback and suggestions.",
    ],
  },
  {
    name: "Mrs. Tanuja Verma",
    role: "Vice-Chairperson",
    image: "/Vice-Chairperson.png",
    alt: "Mrs. Tanuja Verma, Vice-Chairperson of D.A.V. Subathu",
    paragraphs: [
      "Dear Students, Parents, and School Community,",
      "It is with great pleasure that I address you as the Vice-Chairperson of D.A.V. (Devbhoomi Adarsh Vidyalaya) Subathu. We are dedicated to providing a supportive environment where students acquire academic knowledge alongside essential life skills, values, and a strong sense of responsibility.",
      "Our focus is on helping students discover their passions, talents, and individuality—encouraging them to remain curious, creative, and critical thinkers. Our dedicated faculty plays a pivotal role in mentoring students every step of the way, while the involvement and open communication of parents remain invaluable to every child's growth.",
      "Alongside academic learning, we strongly emphasize extracurricular activities and character development so our students grow into confident, compassionate, and socially responsible individuals. Thank you for entrusting us with the education of your children.",
    ],
  },
  {
    name: "Mr. Naresh Jamwal",
    role: "Principal",
    image: "/Principal.png",
    alt: "Mr. Naresh Jamwal, Principal of D.A.V. Subathu",
    paragraphs: [
      "Dear Parents and Students,",
      "The motto of our school is Dedication, Determination, and Discipline, and I believe these principles should be practiced by everyone—not merely spoken aloud. Students must learn to share, care, and remain sensitive toward the world around them: standing by friends in difficult times, radiating goodwill, and carrying themselves with grace and humility.",
      "By developing self-discipline, positive habits, and resilience, students learn to channel their energy constructively and reduce everyday stress. Our school offers diverse academic and co-curricular opportunities so every learner can recognize and harness their strengths, supported wholeheartedly by our management and faculty.",
      "Develop within yourselves a sincere desire to achieve and keep alive a childlike curiosity for learning something new every day. We look forward to working in close partnership with parents and well-wishers to help every student enjoy rewarding, successful years ahead.",
    ],
  },
];

const Management = () => {
  return (
    <div className="space-y-6">
      {LEADERS.map((leader, idx) => (
        <article
          key={leader.name}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div
              className={`lg:col-span-4 ${
                idx % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <div className="aspect-square max-w-[280px] mx-auto overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
                <img
                  src={leader.image}
                  alt={leader.alt}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div
              className={`lg:col-span-8 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed ${
                idx % 2 === 1 ? "lg:order-1" : ""
              }`}
            >
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-xl font-bold text-slate-900">
                  {leader.name}
                </h3>
                <p className="text-sm font-semibold text-blue-700">
                  {leader.role}
                </p>
              </div>
              {leader.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    pIdx === 0 ? "font-semibold text-slate-900" : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default Management;
