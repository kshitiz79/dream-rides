"use client";

import { ArrowRight, Sparkles, ShieldCheck, Clock, Award, Compass } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  onOpenInquiry: () => void;
}

export default function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Dark Cinematic Gradient Overlays */}
      <div className="absolute inset-0 z-0" style={{ position: "absolute" }}>
        <Image
          src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2400&q=85"
          alt="Cinematic Motorcycle"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-[0.42] contrast-[1.12]"
        />
        {/* Multilayered radial and linear dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-transparent to-[#050505]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_90%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Typography & Call-To-Action */}
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl mb-6 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-neutral-200" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-200">
                Premium Motorcycle Rentals
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase italic leading-[1.05] mb-6">
              YOUR RIDE. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
                YOUR RULES.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg md:text-xl text-neutral-300 max-w-2xl font-light leading-relaxed mb-8">
              Discover the freedom of the open road. Find your perfect motorcycle and turn every journey into an unforgettable experience.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href="#inventory"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-black font-extrabold uppercase text-xs tracking-widest hover:bg-neutral-200 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5"
              >
                <span>Explore Our Bikes</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenInquiry}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-neutral-900/80 text-white border border-white/20 font-bold uppercase text-xs tracking-widest hover:bg-white/10 hover:border-white/40 backdrop-blur-xl transition-all duration-300"
              >
                <span>Enquire Now</span>
              </button>
            </div>
          </div>

          {/* Floating Glassmorphism Information Card */}
          <div className="lg:col-span-4 w-full">
            <div className="relative p-6 sm:p-7 rounded-3xl bg-gradient-to-b from-white/10 via-neutral-900/60 to-black/80 backdrop-blur-2xl border border-white/15 shadow-2xl shadow-black/80 overflow-hidden group">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold">
                  Featured Experience
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Fleet Ready
                </span>
              </div>

              <h3 className="text-xl font-bold text-white uppercase italic tracking-wide mb-1">
                Curated Luxury Fleet
              </h3>
              <p className="text-xs text-neutral-400 mb-5 leading-relaxed">
                Superbikes, overland adventure machines, and legendary American cruisers meticulously serviced and insured.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3 text-xs text-neutral-300">
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white border border-white/10">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Zero Hidden Charges</p>
                    <p className="text-[11px] text-neutral-400">Transparent refundable deposit policy</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-neutral-300">
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white border border-white/10">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Rapid Concierge Response</p>
                    <p className="text-[11px] text-neutral-400">Direct booking verification via WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Highlights Strip Below Hero */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-wide">Premium Collection</h4>
                <p className="text-xs text-neutral-400 mt-0.5">BMW, Ducati, Harley & more</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-wide">Flexible Rentals</h4>
                <p className="text-xs text-neutral-400 mt-0.5">Day tours, weekends & expeditions</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-wide">Easy Booking Inquiries</h4>
                <p className="text-xs text-neutral-400 mt-0.5">Streamlined online & WhatsApp flow</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-wide">Customer Assistance</h4>
                <p className="text-xs text-neutral-400 mt-0.5">Dedicated concierge support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

