"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, Loader2 } from "lucide-react";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const businessPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 98201 12233";
  const businessEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "concierge@dreamride.rentals";
  const businessAddress =
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
    "Signature Tower, Ground Floor, Nariman Point, Mumbai 400021, India";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.name,
          phoneNumber: formData.phone,
          email: formData.email,
          bikeId: "general",
          bikeName: "General Inquiry",
          rentalStartDate: new Date().toISOString().split("T")[0],
          rentalEndDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
          pickupLocation: "South Mumbai Luxury Hub",
          message: formData.message,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to submit message");
      }

      setStatus("success");
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit");
    }
  };

  return (
    <section id="contact" className="py-24 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-[0.25em] text-neutral-400">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mt-2 mb-4">
            LET&apos;S PLAN YOUR NEXT RIDE.
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Have questions about motorcycle specifications, custom tour dates, or deposit verification? Our concierge team is here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details & Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                    Direct Phone Line
                  </span>
                  <p className="text-base font-bold text-white mt-0.5">{businessPhone}</p>
                  <p className="text-xs text-neutral-400 mt-1">Available Daily · 9:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                    Concierge Email
                  </span>
                  <p className="text-base font-bold text-white mt-0.5">{businessEmail}</p>
                  <p className="text-xs text-neutral-400 mt-1">Official rental inquiries & agreements</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">
                    Instant WhatsApp Support
                  </span>
                  <p className="text-xs text-neutral-300 mt-1 mb-3">
                    Fastest responses for inventory queries, photos, and document checklists.
                  </p>
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
                  >
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
                    Flagship Center
                  </span>
                  <p className="text-sm font-semibold text-neutral-200 mt-0.5 leading-relaxed">
                    {businessAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl">
            <h3 className="text-2xl font-black text-white uppercase italic tracking-wide mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs text-neutral-400 mb-6">
              Our reservation team will get back to you within 30 minutes during business hours.
            </p>

            {status === "success" ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white uppercase italic mb-2">
                  Message Sent Successfully
                </h4>
                <p className="text-xs text-neutral-300 max-w-sm mx-auto mb-6">
                  Thank you for reaching out. A DREAM RIDE specialist will connect with you right away.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-6 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === "error" && (
                  <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-300">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-2xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9820112233"
                      className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-2xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Your email address"
                    className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-2xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your upcoming travel plan or specific motorcycle model..."
                    className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-2xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

