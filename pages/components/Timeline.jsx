"use client";
import { useScroll, useTransform, useReducedMotion, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import ParallaxPhoto from "@/components/ParallaxPhoto";

const Timeline = ({ data = [] }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateHeight = () => {
      if (ref.current) {
        setHeight(ref.current.getBoundingClientRect().height);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [data.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section
      className="w-full rounded-2xl md:rounded-3xl border border-slate-200 bg-white px-4 sm:px-8 md:px-10 py-10 md:py-14 shadow-sm"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto pb-10 border-b border-slate-100">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
              Archive &amp; Highlights
            </p>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              Event Timeline &amp; Videos
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl leading-relaxed">
              A chronological look at memorable celebrations, performances, and
              campus milestones at D.A.V. Subathu.
            </p>
          </div>
          <div className="w-full md:w-[360px] lg:w-[420px] shrink-0">
            <ParallaxPhoto
              src="/assets/header2.jpg"
              alt="D.A.V. Subathu lamp lighting ceremony"
              range={[-10, 10]}
              className="aspect-[16/10] w-full rounded-2xl border border-slate-200 shadow-md"
            />
          </div>
        </div>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pt-4 pb-8">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-24 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-20 items-center top-28 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-0 md:left-0 w-10 rounded-full bg-white flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-blue-100 border-2 border-blue-600" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-14 md:text-3xl font-bold text-slate-700">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-14 pr-1 md:pl-4 w-full min-w-0">
              <h3 className="md:hidden block text-xl mb-3 text-left font-bold text-slate-800">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        <div
          style={{
            height: `${height}px`,
          }}
          className="absolute left-5 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-slate-200 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          {!prefersReducedMotion && (
            <motion.div
              style={{
                height: heightTransform,
                opacity: opacityTransform,
              }}
              className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-amber-400 via-blue-600 to-transparent from-[0%] via-[15%] rounded-full"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
