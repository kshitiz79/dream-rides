"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Gauge,
  Zap,
  Fuel,
  Shield,
  FileText,
  Calendar,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { Motorcycle } from "@/lib/types";
import { getBikeInquiryWhatsAppUrl } from "@/lib/whatsapp";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InquiryModal from "@/components/InquiryModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

interface MotorcycleDetailClientProps {
  bike: Motorcycle;
  allBikes: Motorcycle[];
}

export default function MotorcycleDetailClient({
  bike,
  allBikes,
}: MotorcycleDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const images = bike.images && bike.images.length > 0
    ? bike.images
    : ["https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80"];

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f5] flex flex-col">
      <Navbar onOpenInquiry={() => setInquiryModalOpen(true)} />

      <main className="flex-1 pt-24 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back Link */}
          <div className="py-6 flex items-center justify-between">
            <Link
              href="/#inventory"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Collection</span>
            </Link>

            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <span>{bike.brand}</span>
              <span>/</span>
              <span className="text-white font-medium">{bike.name}</span>
            </div>
          </div>

          {/* Main Grid: Gallery + Header Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left: Gallery (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {/* Primary Large Image View */}
              <div
                className="relative h-[380px] sm:h-[480px] md:h-[540px] w-full rounded-3xl overflow-hidden bg-neutral-950 border border-white/10 shadow-2xl"
                style={{ position: "relative" }}
              >
                <Image
                  src={images[selectedImage]}
                  alt={bike.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                {/* Badges on Image */}
                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-black/70 text-white backdrop-blur-md border border-white/20">
                    {bike.category}
                  </span>
                  {bike.featured && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white text-black shadow-lg">
                      <Sparkles className="w-3 h-3" />
                      Signature Fleet
                    </span>
                  )}
                </div>

                <div className="absolute top-5 right-5">
                  {bike.isAvailable ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Available for Booking
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-neutral-900/90 text-neutral-400 border border-neutral-700 backdrop-blur-md">
                      <XCircle className="w-3.5 h-3.5 text-neutral-500" />
                      Currently Booked
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnails row */}
              {images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      style={{ position: "relative" }}
                      className={`relative w-24 h-16 sm:w-28 sm:h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                        selectedImage === idx
                          ? "border-white scale-105 shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${bike.name} thumbnail ${idx + 1}`}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Quick Overview & Tariff Card (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-bold mb-2">
                  {bike.brand} · Model Year {bike.modelYear}
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mb-4">
                  {bike.name}
                </h1>

                <p className="text-sm text-neutral-300 leading-relaxed font-light mb-8">
                  {bike.shortDescription}
                </p>

                {/* Tariff Card */}
                <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-xl mb-8 shadow-xl">
                  <div className="flex items-baseline justify-between border-b border-white/10 pb-5 mb-5">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-neutral-400 block font-semibold">
                        Daily Rental Tariff
                      </span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                          ₹{bike.pricePerDay.toLocaleString()}
                        </span>
                        <span className="text-xs text-neutral-400">/ 24 hrs</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] uppercase tracking-wider text-neutral-400 block font-semibold">
                        Refundable Deposit
                      </span>
                      <span className="text-lg font-bold text-neutral-200 mt-1 block">
                        ₹{bike.securityDeposit.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-neutral-300">
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-400">Daily Kilometers Included</span>
                      <span className="font-semibold text-white">200 - 250 km/day</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-400">Insurance</span>
                      <span className="font-semibold text-white">Comprehensive Transit</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-400">Helmets</span>
                      <span className="font-semibold text-white">Complimentary DOT Helmets</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setInquiryModalOpen(true)}
                  className="w-full py-4 rounded-full bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-neutral-200 transition-all shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5"
                >
                  ENQUIRE ABOUT THIS BIKE
                </button>

                <a
                  href={getBikeInquiryWhatsAppUrl(bike.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/20 hover:border-white/35 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Full Specifications Grid */}
          <div className="mt-20 pt-16 border-t border-white/10">
            <h2 className="text-2xl font-black text-white uppercase italic tracking-wide mb-8">
              Technical Specifications & Performance
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                  <Gauge className="w-4 h-4 text-white" />
                  <span>Displacement</span>
                </div>
                <p className="text-lg font-bold text-white">{bike.engineCc} CC</p>
              </div>

              {bike.power && (
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                    <Zap className="w-4 h-4 text-white" />
                    <span>Peak Power</span>
                  </div>
                  <p className="text-lg font-bold text-white">{bike.power}</p>
                </div>
              )}

              {bike.torque && (
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                    <Zap className="w-4 h-4 text-white" />
                    <span>Torque</span>
                  </div>
                  <p className="text-lg font-bold text-white">{bike.torque}</p>
                </div>
              )}

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                  <Fuel className="w-4 h-4 text-white" />
                  <span>Fuel Type</span>
                </div>
                <p className="text-lg font-bold text-white">{bike.fuelType}</p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                  <FileText className="w-4 h-4 text-white" />
                  <span>Transmission</span>
                </div>
                <p className="text-base font-bold text-white">{bike.transmission}</p>
              </div>

              {bike.mileage && (
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                    <Gauge className="w-4 h-4 text-white" />
                    <span>Mileage (Est.)</span>
                  </div>
                  <p className="text-base font-bold text-white">{bike.mileage}</p>
                </div>
              )}

              {bike.fuelCapacity && (
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                    <Fuel className="w-4 h-4 text-white" />
                    <span>Fuel Tank Capacity</span>
                  </div>
                  <p className="text-base font-bold text-white">{bike.fuelCapacity}</p>
                </div>
              )}

              {bike.weight && (
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
                    <Gauge className="w-4 h-4 text-white" />
                    <span>Kerb / Dry Weight</span>
                  </div>
                  <p className="text-base font-bold text-white">{bike.weight}</p>
                </div>
              )}
            </div>
          </div>

          {/* Description & Features */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl font-black text-white uppercase italic tracking-wide">
                Vehicle Overview
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light whitespace-pre-line">
                {bike.description}
              </p>

              {bike.features && bike.features.length > 0 && (
                <div className="pt-6">
                  <h3 className="text-lg font-bold text-white uppercase italic tracking-wide mb-4">
                    Key Features & Electronics
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {bike.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-neutral-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Conditions & Requirements */}
            <div className="lg:col-span-5 space-y-8">
              {/* Rental Conditions */}
              <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2.5 mb-4">
                  <Shield className="w-5 h-5 text-white" />
                  <h3 className="text-base font-bold text-white uppercase italic">
                    Rental Conditions
                  </h3>
                </div>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  {bike.rentalConditions.map((cond, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-neutral-400 font-bold">•</span>
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mandatory Documents */}
              <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2.5 mb-4">
                  <Calendar className="w-5 h-5 text-white" />
                  <h3 className="text-base font-bold text-white uppercase italic">
                    Important Requirements
                  </h3>
                </div>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  {bike.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-white font-bold">✓</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar on Mobile/Tablet */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-xl border-t border-white/10 p-4 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-semibold">
            Tariff
          </span>
          <span className="text-lg font-black text-white">
            ₹{bike.pricePerDay.toLocaleString()}
            <span className="text-xs text-neutral-400 font-normal"> /day</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={getBikeInquiryWhatsAppUrl(bike.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-emerald-600 text-white"
            aria-label="WhatsApp"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          <button
            onClick={() => setInquiryModalOpen(true)}
            className="px-6 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider"
          >
            Enquire Now
          </button>
        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        selectedBike={bike}
        bikes={allBikes}
      />
    </div>
  );
}

