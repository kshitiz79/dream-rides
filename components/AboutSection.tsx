"use client";

import Image from "next/image";
import { Check, Shield, Flame, Compass } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Visual Display */}
          <div className="lg:col-span-5 relative" style={{ position: "relative" }}>
            <div
              className="relative h-[480px] sm:h-[540px] w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
              style={{ position: "relative" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1400&q=80"
                alt="Motorcycle Adventure"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center filter brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* Glassmorphic Stamp */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/15">
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-neutral-400 block mb-1">
                  Brand Philosophy
                </span>
                <p className="text-sm font-semibold text-white italic">
                  &ldquo;A journey is best measured in friendships, curves, and unforgettable throttle turns.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Storytelling & Mission */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-widest text-neutral-300 mb-4">
              <span>About DREAM RIDE</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mb-6">
              MORE THAN A RIDE. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-300 to-neutral-500">
                IT&apos;S A FEELING.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-6 font-light">
              At <strong>DREAM RIDE</strong>, we believe renting a motorcycle shouldn&apos;t just be a transaction—it should be the gateway to an extraordinary story. We curate world-class motorcycles so enthusiasts and travelers can experience the open road with total freedom, elegance, and peace of mind.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-6 w-full">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2.5 mb-2">
                  <Flame className="w-4 h-4 text-white" />
                  <h4 className="text-sm font-bold text-white uppercase italic">Our Vision</h4>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  To be the gold standard in luxury and performance motorcycle rentals, making dream machines accessible to passionate riders.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2.5 mb-2">
                  <Compass className="w-4 h-4 text-white" />
                  <h4 className="text-sm font-bold text-white uppercase italic">Our Mission</h4>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  To provide impeccably maintained, insured motorcycles backed by personal concierge assistance and transparent conditions.
                </p>
              </div>
            </div>

            <h4 className="text-xs uppercase tracking-widest font-bold text-neutral-400 mb-4">
              Why Choose DREAM RIDE
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {[
                "Pristine, factory-serviced motorcycles",
                "Full comprehensive road transit coverage",
                "Straightforward inquiry & document verification",
                "High-performance accessories & luggage setups",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-neutral-200">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

