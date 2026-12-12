"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageSquare, Phone, Mail, MapPin } from "lucide-react";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  const businessPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 98201 12233";
  const businessEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "concierge@dreamride.rentals";

  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-12 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-3.5 mb-4 group inline-flex">
              <div
                className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20 bg-black"
                style={{ position: "relative" }}
              >
                <Image
                  src="/logo.jpg"
                  alt="DREAM RIDE Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-wider text-white uppercase italic">
                  DREAM RIDE
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400 font-medium">
                  Turning Dreams Into Reality
                </span>
              </div>
            </Link>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm mt-3">
              India&apos;s premier luxury and high-performance motorcycle rental service. Experience precision-engineered machines with unmatched freedom, transparent tariffs, and dedicated roadside assistance.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white bg-emerald-950/60 border border-emerald-500/30 hover:bg-emerald-900/60 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-white transition-colors">
                  Explore Bikes
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Motorcycle Categories */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#inventory" className="hover:text-white transition-colors">
                  Adventure & Touring
                </a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-white transition-colors">
                  Superbikes & Supersport
                </a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-white transition-colors">
                  Cruisers & Muscle
                </a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-white transition-colors">
                  Retro & Cafe Racers
                </a>
              </li>
              <li>
                <a href="#inventory" className="hover:text-white transition-colors">
                  Naked Streetfighters
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Contact & Hub
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>Nariman Point & Bandra West, Mumbai, Maharashtra</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>{businessPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-white shrink-0" />
                <span>{businessEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-400 gap-4">
          <p>
            &copy; {new Date().getFullYear()} DREAM RIDE. All rights reserved. Turning Dreams Into Reality.
          </p>
          <div className="flex items-center gap-6">
            <span>Inquiry-Based Motorcycle Rentals</span>
            <span>·</span>
            <span>Security Deposit Required</span>
            <span>·</span>
            <span>Valid Driving License Mandatory</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

