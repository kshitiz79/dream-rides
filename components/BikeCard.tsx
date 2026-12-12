"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Gauge, CheckCircle2, XCircle } from "lucide-react";
import { Motorcycle } from "@/lib/types";

interface BikeCardProps {
  bike: Motorcycle;
  onEnquire: (bike: Motorcycle) => void;
}

export default function BikeCard({ bike, onEnquire }: BikeCardProps) {
  return (
    <div className="group relative rounded-3xl bg-gradient-to-b from-white/[0.07] to-white/[0.02] border border-white/10 hover:border-white/30 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8),0_0_25px_rgba(255,255,255,0.06)] flex flex-col justify-between">
      <div>
        {/* Motorcycle Image Container */}
        <div
          className="relative h-56 sm:h-64 w-full overflow-hidden bg-neutral-950"
          style={{ position: "relative" }}
        >
          <Image
            src={bike.images[0] || "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"}
            alt={bike.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/30" />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/70 text-white backdrop-blur-md border border-white/20">
              {bike.category}
            </span>
          </div>

          {/* Availability Badge */}
          <div className="absolute top-4 right-4 z-10">
            {bike.isAvailable ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Available
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold bg-neutral-900/90 text-neutral-400 border border-neutral-700 backdrop-blur-md">
                <XCircle className="w-3 h-3 text-neutral-500" />
                Booked
              </span>
            )}
          </div>

          {/* Engine Capacity Pill */}
          <div className="absolute bottom-3 right-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-neutral-200 border border-white/15 backdrop-blur-md">
              <Gauge className="w-3 h-3" />
              {bike.engineCc} CC
            </span>
          </div>
        </div>

        {/* Card Details */}
        <div className="p-6">
          <div className="flex items-center justify-between text-xs text-neutral-400 uppercase tracking-widest font-semibold mb-1">
            <span>{bike.brand}</span>
            <span>{bike.modelYear}</span>
          </div>

          <h3 className="text-xl font-bold text-white uppercase italic tracking-wide group-hover:text-neutral-100 transition-colors line-clamp-1">
            {bike.name}
          </h3>

          <p className="mt-2.5 text-xs text-neutral-400 line-clamp-2 leading-relaxed">
            {bike.shortDescription}
          </p>

          {/* Price strip */}
          <div className="mt-5 pt-4 border-t border-white/10 flex items-baseline justify-between">
            <div>
              <span className="text-xs text-neutral-400 block font-medium">Rental Tariff</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white tracking-tight">
                  ₹{bike.pricePerDay.toLocaleString()}
                </span>
                <span className="text-xs text-neutral-400 font-normal">/ day</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-neutral-400 block uppercase tracking-wider">Deposit</span>
              <span className="text-xs text-neutral-300 font-medium">
                ₹{bike.securityDeposit.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-6 pt-0 grid grid-cols-2 gap-3">
        <Link
          href={`/bikes/${bike.id}`}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-neutral-300 bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25 transition-all duration-200"
        >
          <span>Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>

        <button
          onClick={() => onEnquire(bike)}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-neutral-200 transition-all duration-200 shadow-[0_0_15px_rgba(255,255,255,0.15)]"
        >
          <span>Enquire</span>
        </button>
      </div>
    </div>
  );
}

