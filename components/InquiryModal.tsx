"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2, MessageSquare, AlertCircle, Loader2, Calendar, MapPin, User, Phone, Mail, Clock } from "lucide-react";
import { Motorcycle } from "@/lib/types";
import { getBikeInquiryWhatsAppUrl } from "@/lib/whatsapp";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedBike: Motorcycle | null;
  bikes: Motorcycle[];
}

export default function InquiryModal({
  isOpen,
  onClose,
  selectedBike,
  bikes,
}: InquiryModalProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    phoneNumber: "",
    email: "",
    bikeId: selectedBike?.id || "",
    bikeName: selectedBike?.name || "",
    rentalStartDate: "",
    rentalEndDate: "",
    pickupLocation: "South Mumbai Luxury Hub",
    pickupTime: "10:00 AM",
    drivingExperience: "Experienced (3+ years)",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  // Sync state when selectedBike changes or modal opens
  useEffect(() => {
    if (selectedBike) {
      setFormData((prev) => ({
        ...prev,
        bikeId: selectedBike.id,
        bikeName: selectedBike.name,
      }));
    } else if (bikes.length > 0 && !formData.bikeId) {
      setFormData((prev) => ({
        ...prev,
        bikeId: bikes[0].id,
        bikeName: bikes[0].name,
      }));
    }
    setError(null);
    setSuccessData(null);
  }, [selectedBike, bikes, isOpen]);

  if (!isOpen) return null;

  const handleBikeChange = (id: string) => {
    const found = bikes.find((b) => b.id === id);
    setFormData((prev) => ({
      ...prev,
      bikeId: id,
      bikeName: found ? found.name : "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    // Date validation
    if (new Date(formData.rentalEndDate) < new Date(formData.rentalStartDate)) {
      setError("Rental end date cannot be earlier than the start date.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to submit inquiry. Please try again.");
      }

      setSuccessData({
        referenceId: json.data.referenceId,
        message: json.message,
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const pickupLocations = [
    "South Mumbai Luxury Hub (Nariman Point)",
    "Bandra West Experience Center",
    "Mumbai International Airport (T2) Delivery",
    "Navi Mumbai Pickup Point",
    "Custom Residence Delivery (Mumbai / MMR)",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Dark backdrop blur */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-white/20 rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden z-10 my-8">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.02]">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-neutral-400">
              DREAM RIDE Concierge
            </span>
            <h3 className="text-xl font-black text-white uppercase italic tracking-wide">
              {successData ? "Inquiry Confirmed" : "Rental Inquiry Request"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {successData ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono font-bold tracking-widest text-white mb-4">
                Reference ID: {successData.referenceId}
              </div>

              <h4 className="text-2xl font-black text-white uppercase italic mb-3">
                Your DREAM RIDE inquiry has been received!
              </h4>

              <p className="text-neutral-300 text-sm max-w-md mx-auto leading-relaxed mb-6">
                Our team will contact you shortly to help you find your perfect ride and verify document requirements.
              </p>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-xs text-neutral-400 max-w-md mx-auto mb-8 text-left space-y-1">
                <p>
                  <strong className="text-white">Motorcycle:</strong> {formData.bikeName}
                </p>
                <p>
                  <strong className="text-white">Dates:</strong> {formData.rentalStartDate} to {formData.rentalEndDate}
                </p>
                <p>
                  <strong className="text-white">Pickup Location:</strong> {formData.pickupLocation}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getBikeInquiryWhatsAppUrl(
                    formData.bikeName,
                    formData.rentalStartDate,
                    formData.rentalEndDate,
                    formData.pickupLocation
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/30"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Continue on WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-neutral-200 transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Notice Banner */}
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs text-neutral-300 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <p>
                  <span className="font-semibold text-white">Inquiry-based rental:</span> We verify your documents and schedule before confirming your dream ride. No payment is charged upfront.
                </p>
              </div>

              {error && (
                <div className="p-3.5 rounded-2xl bg-red-950/40 border border-red-500/30 text-xs text-red-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Preferred Motorcycle */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2">
                  Preferred Motorcycle <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.bikeId}
                  onChange={(e) => handleBikeChange(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white focus:outline-none focus:border-white/40"
                >
                  {bikes.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.brand} · ₹{b.pricePerDay.toLocaleString()}/day)
                    </option>
                  ))}
                </select>
              </div>

              {/* Customer Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-neutral-400" />
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-neutral-400" />
                    Mobile Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    placeholder="e.g. 9820112233"
                    className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-neutral-400" />
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. rahul@example.com"
                  className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                    Rental Start Date <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.rentalStartDate}
                    onChange={(e) => setFormData({ ...formData, rentalStartDate: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white focus:outline-none focus:border-white/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                    Rental End Date <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={formData.rentalStartDate || new Date().toISOString().split("T")[0]}
                    value={formData.rentalEndDate}
                    onChange={(e) => setFormData({ ...formData, rentalEndDate: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white focus:outline-none focus:border-white/40"
                  />
                </div>
              </div>

              {/* Pickup Location & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                    Pickup Location <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={formData.pickupLocation}
                    onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white focus:outline-none focus:border-white/40"
                  >
                    {pickupLocations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-neutral-400" />
                    Preferred Pickup Time
                  </label>
                  <select
                    value={formData.pickupTime}
                    onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white focus:outline-none focus:border-white/40"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="06:00 PM">06:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Driving Experience */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2">
                  Riding Experience (Optional)
                </label>
                <select
                  value={formData.drivingExperience}
                  onChange={(e) => setFormData({ ...formData, drivingExperience: e.target.value })}
                  className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white focus:outline-none focus:border-white/40"
                >
                  <option value="Experienced (3+ years)">Experienced (3+ years)</option>
                  <option value="Intermediate (1-3 years)">Intermediate (1-3 years)</option>
                  <option value="Superbike/High-CC Veteran">Superbike/High-CC Veteran</option>
                  <option value="Adventure Tourer">Adventure Tourer</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2">
                  Special Requests / Destination (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Need riding gear, helmet size, specific routes, or long-term tour details..."
                  className="w-full px-4 py-3 bg-black border border-white/15 rounded-2xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/40"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-neutral-200 disabled:opacity-50 transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit Inquiry</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

