"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, BookOpen } from "lucide-react";
import { weddingData } from "@/config/weddingData";

export default function LoveStory() {
  return (
    <section
      id="story"
      className="py-16 sm:py-20 px-4 bg-pearl/65 relative overflow-hidden royal-bg scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lilac-100 border border-gold-300 text-lilac-950 text-xs font-cinzel tracking-widest uppercase mb-3 shadow-sm font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
            Our Journey
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-lilac-950 leading-tight px-2">
            &ldquo;Every Love Story Is Beautiful,
            <span className="font-script text-4xl sm:text-6xl text-gold-800 block mt-3 px-4 py-1 leading-normal">
              But Ours Is Written by God.&rdquo;
            </span>
          </h2>
          <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-gold-700 text-sm">✦ ✝ ✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-gold-500" />
          </div>
          <p className="font-sans text-xs sm:text-sm text-slateMuted max-w-xl mx-auto">
            A testament to God&apos;s unfailing guidance, family blessings, and two hearts created to walk together in faith and grace.
          </p>
        </div>

        {/* Timeline Sequence */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-gold-300 via-lilac-300 to-gold-400 -translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {weddingData.story.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isLandscape = milestone.aspect === "landscape";

              return (
                <div
                  key={milestone.id}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node Badge — high-contrast gold-700 tile */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-cream border-2 border-gold-600 items-center justify-center shadow-luxury z-10"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-gold-800 to-gold-600 flex items-center justify-center">
                      <Heart className="w-3.5 h-3.5 fill-white text-white" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 24 : -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45 }}
                    className="w-full md:w-1/2"
                  >
                    <div className="royal-parchment-card p-6 sm:p-8 relative">
                      {(milestone.year || milestone.tag) && (
                        <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-gold-200/70">
                          {milestone.year && (
                            <span className="font-cinzel text-xs tracking-[0.2em] text-gold-700 font-bold uppercase">
                              {milestone.year}
                            </span>
                          )}
                          {milestone.tag && (
                            <span className="text-xs font-cinzel font-semibold bg-lilac-100 text-lilac-950 px-3 py-0.5 rounded-full border border-lilac-300">
                              {milestone.tag}
                            </span>
                          )}
                        </div>
                      )}

                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-lilac-950 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-lilac-900 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Milestone Visual matched strictly to natural photo aspect + object-top */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45 }}
                    className="w-full md:w-1/2"
                  >
                    <div
                      className={`p-2.5 bg-gradient-to-tr from-gold-300 via-cream to-gold-400 rounded-3xl shadow-luxury overflow-hidden group mx-auto ${
                        isLandscape ? "w-full" : "max-w-xs sm:max-w-sm"
                      }`}
                    >
                      <div
                        className={`relative rounded-2xl overflow-hidden bg-lilac-100 border border-gold-400/50 ${
                          isLandscape ? "aspect-[16/10]" : "aspect-[4/5]"
                        }`}
                      >
                        <img
                          src={milestone.image}
                          alt={milestone.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
