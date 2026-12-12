"use client";

import { Compass, Bike, Send, Key } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "EXPLORE",
      description: "Browse our motorcycle collection of prestigious superbikes, cruisers, and adventure tourers.",
      icon: Compass,
    },
    {
      num: "02",
      title: "SELECT",
      description: "Choose your dream motorcycle that fits your journey, riding posture, and terrain ambitions.",
      icon: Bike,
    },
    {
      num: "03",
      title: "ENQUIRE",
      description: "Submit your rental requirements and travel dates effortlessly through our online form or WhatsApp.",
      icon: Send,
    },
    {
      num: "04",
      title: "RIDE",
      description: "Our concierge team verifies your documents, readies the machine, and hands over the key to your adventure.",
      icon: Key,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-[0.25em] text-neutral-400">
            Effortless Process
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mt-2 mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            From discovering your dream machine to rolling the throttle on the open highway in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative p-8 rounded-3xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/10 hover:border-white/25 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="text-3xl font-black italic tracking-tighter text-white/30 group-hover:text-white transition-colors">
                    {step.num}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-lg font-black text-white uppercase italic tracking-wide mb-2.5">
                  {step.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

