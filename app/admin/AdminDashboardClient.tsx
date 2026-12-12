"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Bike,
  Inbox,
  CheckCircle,
  Clock,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Search,
  MessageSquare,
  X,
  Loader2,
  AlertTriangle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { Motorcycle, Inquiry, InquiryStatus, BikeCategory } from "@/lib/types";
import { getCustomerContactWhatsAppUrl } from "@/lib/whatsapp";

interface AdminDashboardClientProps {
  initialBikes: Motorcycle[];
  initialInquiries: Inquiry[];
}

export default function AdminDashboardClient({
  initialBikes,
  initialInquiries,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [bikes, setBikes] = useState<Motorcycle[]>(initialBikes);
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [activeTab, setActiveTab] = useState<"inquiries" | "bikes">("inquiries");

  // Inquiries filter state
  const [inquirySearch, setInquirySearch] = useState("");
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<string>("all");
  const [editingInquiry, setEditingInquiry] = useState<Inquiry | null>(null);

  // Bike editing/adding modal state
  const [bikeModalOpen, setBikeModalOpen] = useState(false);
  const [editingBike, setEditingBike] = useState<Motorcycle | null>(null);
  const [bikeFormData, setBikeFormData] = useState<{
    name: string;
    brand: string;
    modelYear: number;
    category: BikeCategory;
    engineCc: number;
    power: string;
    torque: string;
    mileage: string;
    transmission: string;
    fuelType: string;
    fuelCapacity: string;
    pricePerDay: number;
    securityDeposit: number;
    isAvailable: boolean;
    featured: boolean;
    shortDescription: string;
    description: string;
    imageUrl: string;
    featuresStr: string;
  }>({
    name: "",
    brand: "",
    modelYear: new Date().getFullYear(),
    category: "Sports",
    engineCc: 1000,
    power: "",
    torque: "",
    mileage: "",
    transmission: "6-speed Manual",
    fuelType: "Petrol",
    fuelCapacity: "18 Litres",
    pricePerDay: 5000,
    securityDeposit: 20000,
    isAvailable: true,
    featured: false,
    shortDescription: "",
    description: "",
    imageUrl: "",
    featuresStr: "",
  });

  const [savingBike, setSavingBike] = useState(false);

  // Metrics
  const totalBikes = bikes.length;
  const availableBikes = bikes.filter((b) => b.isAvailable).length;
  const unavailableBikes = totalBikes - availableBikes;
  const totalInquiries = inquiries.length;
  const newInquiries = inquiries.filter((i) => i.status === "New").length;
  const confirmedRentals = inquiries.filter((i) => i.status === "Confirmed").length;

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // Inquiry Status & Notes Update
  const handleUpdateInquiryStatus = async (
    id: string,
    newStatus: InquiryStatus,
    notes?: string
  ) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, notes }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === id ? data.data : inq))
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Bike Operations
  const handleToggleBikeAvailability = async (bike: Motorcycle) => {
    const updatedStatus = !bike.isAvailable;
    try {
      const res = await fetch(`/api/bikes/${bike.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: updatedStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBikes((prev) =>
          prev.map((b) => (b.id === bike.id ? { ...b, isAvailable: updatedStatus } : b))
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteBike = async (id: string) => {
    if (!confirm("Are you sure you want to delete this motorcycle from the fleet?")) return;
    try {
      const res = await fetch(`/api/bikes/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setBikes((prev) => prev.filter((b) => b.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const openAddBikeModal = () => {
    setEditingBike(null);
    setBikeFormData({
      name: "",
      brand: "",
      modelYear: new Date().getFullYear(),
      category: "Sports",
      engineCc: 1000,
      power: "",
      torque: "",
      mileage: "",
      transmission: "6-speed Manual",
      fuelType: "Petrol",
      fuelCapacity: "18 Litres",
      pricePerDay: 6000,
      securityDeposit: 25000,
      isAvailable: true,
      featured: false,
      shortDescription: "",
      description: "",
      imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80",
      featuresStr: "Cornering ABS, Traction Control, Quickshifter, TFT Display",
    });
    setBikeModalOpen(true);
  };

  const openEditBikeModal = (bike: Motorcycle) => {
    setEditingBike(bike);
    setBikeFormData({
      name: bike.name,
      brand: bike.brand,
      modelYear: bike.modelYear,
      category: bike.category,
      engineCc: bike.engineCc,
      power: bike.power || "",
      torque: bike.torque || "",
      mileage: bike.mileage || "",
      transmission: bike.transmission,
      fuelType: bike.fuelType,
      fuelCapacity: bike.fuelCapacity || "",
      pricePerDay: bike.pricePerDay,
      securityDeposit: bike.securityDeposit,
      isAvailable: bike.isAvailable,
      featured: Boolean(bike.featured),
      shortDescription: bike.shortDescription,
      description: bike.description,
      imageUrl: bike.images[0] || "",
      featuresStr: bike.features ? bike.features.join(", ") : "",
    });
    setBikeModalOpen(true);
  };

  const handleSaveBike = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingBike(true);

    const payload = {
      name: bikeFormData.name,
      brand: bikeFormData.brand,
      modelYear: Number(bikeFormData.modelYear),
      category: bikeFormData.category,
      engineCc: Number(bikeFormData.engineCc),
      power: bikeFormData.power,
      torque: bikeFormData.torque,
      mileage: bikeFormData.mileage,
      transmission: bikeFormData.transmission,
      fuelType: bikeFormData.fuelType,
      fuelCapacity: bikeFormData.fuelCapacity,
      pricePerDay: Number(bikeFormData.pricePerDay),
      securityDeposit: Number(bikeFormData.securityDeposit),
      isAvailable: bikeFormData.isAvailable,
      featured: bikeFormData.featured,
      shortDescription: bikeFormData.shortDescription,
      description: bikeFormData.description,
      images: [bikeFormData.imageUrl],
      features: bikeFormData.featuresStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      rentalConditions: [
        "Minimum rider age: 21 years",
        "Valid Class MCWG license required",
        "Refundable security deposit before handover",
        "250 km included per day (additional ₹25/km)",
      ],
      requirements: [
        "Original Driving License",
        "Government Photo ID",
        "Security Deposit",
      ],
    };

    try {
      if (editingBike) {
        const res = await fetch(`/api/bikes/${editingBike.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setBikes((prev) =>
            prev.map((b) => (b.id === editingBike.id ? data.data : b))
          );
        }
      } else {
        const res = await fetch("/api/bikes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setBikes((prev) => [data.data, ...prev]);
        }
      }
      setBikeModalOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setSavingBike(false);
    }
  };

  // Filtered inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    if (inquiryStatusFilter !== "all" && inq.status !== inquiryStatusFilter) {
      return false;
    }
    if (inquirySearch.trim()) {
      const q = inquirySearch.toLowerCase();
      const matches =
        inq.customerName.toLowerCase().includes(q) ||
        inq.phoneNumber.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.referenceId.toLowerCase().includes(q) ||
        inq.bikeName.toLowerCase().includes(q);
      if (!matches) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f5f5] flex flex-col">
      {/* Top Navigation */}
      <header className="bg-black/90 border-b border-white/10 px-6 py-4 sticky top-0 z-30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="relative w-10 h-10 rounded-full overflow-hidden border border-white/20 bg-black"
              style={{ position: "relative" }}
            >
              <Image src="/logo.jpg" alt="Logo" fill sizes="40px" className="object-cover" />
            </div>
            <div>
              <span className="text-base font-black text-white uppercase italic tracking-wider block">
                DREAM RIDE
              </span>
              <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-semibold">
                Admin Control Center
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="text-xs text-neutral-300 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
            >
              <span>View Live Website</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-xs font-semibold text-red-300 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* KPI Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">
              Total Fleet
            </span>
            <div className="text-2xl font-black text-white">{totalBikes}</div>
            <span className="text-[10px] text-neutral-400">Motorcycles</span>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">
              Available
            </span>
            <div className="text-2xl font-black text-emerald-400">{availableBikes}</div>
            <span className="text-[10px] text-neutral-400">Ready to rent</span>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">
              Booked / Service
            </span>
            <div className="text-2xl font-black text-amber-400">{unavailableBikes}</div>
            <span className="text-[10px] text-neutral-400">Unavailable</span>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">
              Total Inquiries
            </span>
            <div className="text-2xl font-black text-white">{totalInquiries}</div>
            <span className="text-[10px] text-neutral-400">Submissions</span>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">
              New Inquiries
            </span>
            <div className="text-2xl font-black text-indigo-400">{newInquiries}</div>
            <span className="text-[10px] text-neutral-400">Pending review</span>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">
              Confirmed
            </span>
            <div className="text-2xl font-black text-emerald-400">{confirmedRentals}</div>
            <span className="text-[10px] text-neutral-400">Active rentals</span>
          </div>
        </div>

        {/* Tab Navigation & Primary Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-8">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("inquiries")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === "inquiries"
                  ? "bg-white text-black shadow-lg shadow-white/10"
                  : "bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Inquiries ({inquiries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("bikes")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === "bikes"
                  ? "bg-white text-black shadow-lg shadow-white/10"
                  : "bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <Bike className="w-4 h-4" />
              <span>Fleet Management ({bikes.length})</span>
            </button>
          </div>

          {activeTab === "bikes" && (
            <button
              onClick={openAddBikeModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Motorcycle</span>
            </button>
          )}
        </div>

        {/* TAB 1: INQUIRIES MANAGEMENT */}
        {activeTab === "inquiries" && (
          <div className="space-y-6">
            {/* Search & Filter Toolbar */}
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/[0.03] p-4 rounded-2xl border border-white/10">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  placeholder="Search inquiries by customer, phone, email, or bike..."
                  className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="w-full sm:w-auto">
                <select
                  value={inquiryStatusFilter}
                  onChange={(e) => setInquiryStatusFilter(e.target.value)}
                  className="w-full sm:w-auto px-4 py-2.5 bg-black/60 border border-white/10 rounded-xl text-xs text-neutral-200 uppercase tracking-wider focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Discussion">In Discussion</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Inquiries List */}
            {filteredInquiries.length > 0 ? (
              <div className="space-y-4">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-mono text-xs font-bold text-neutral-300 bg-white/10 px-2.5 py-0.5 rounded-full">
                            {inq.referenceId}
                          </span>
                          <span className="text-xs text-neutral-400">
                            {new Date(inq.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-white">
                          {inq.customerName}
                        </h4>
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center gap-3">
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            handleUpdateInquiryStatus(inq.id, e.target.value as InquiryStatus, inq.notes)
                          }
                          className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border focus:outline-none ${
                            inq.status === "New"
                              ? "bg-indigo-950/60 border-indigo-500/40 text-indigo-300"
                              : inq.status === "Confirmed"
                              ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-300"
                              : inq.status === "Contacted"
                              ? "bg-sky-950/60 border-sky-500/40 text-sky-300"
                              : inq.status === "Rejected"
                              ? "bg-red-950/60 border-red-500/40 text-red-300"
                              : "bg-neutral-900 border-neutral-700 text-neutral-300"
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Discussion">In Discussion</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Completed">Completed</option>
                        </select>

                        {/* Direct WhatsApp Customer Contact Button */}
                        <a
                          href={getCustomerContactWhatsAppUrl(
                            inq.phoneNumber,
                            inq.customerName,
                            inq.bikeName,
                            inq.referenceId
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                          title="Contact customer on WhatsApp"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors"
                          title="Delete spam inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Details Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-neutral-300 mb-4">
                      <div>
                        <span className="text-neutral-400 block text-[10px] uppercase tracking-wider">
                          Motorcycle
                        </span>
                        <span className="font-semibold text-white">{inq.bikeName}</span>
                      </div>

                      <div>
                        <span className="text-neutral-400 block text-[10px] uppercase tracking-wider">
                          Rental Dates
                        </span>
                        <span className="font-semibold text-white">
                          {inq.rentalStartDate} to {inq.rentalEndDate}
                        </span>
                      </div>

                      <div>
                        <span className="text-neutral-400 block text-[10px] uppercase tracking-wider">
                          Contact
                        </span>
                        <span className="block font-semibold text-white">{inq.phoneNumber}</span>
                        <span className="text-neutral-400">{inq.email}</span>
                      </div>

                      <div>
                        <span className="text-neutral-400 block text-[10px] uppercase tracking-wider">
                          Pickup Location & Time
                        </span>
                        <span className="font-semibold text-white">{inq.pickupLocation}</span>
                        {inq.pickupTime && (
                          <span className="text-neutral-400 block">@ {inq.pickupTime}</span>
                        )}
                      </div>
                    </div>

                    {/* Message & Experience */}
                    {(inq.message || inq.drivingExperience) && (
                      <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-xs text-neutral-300 mb-3 space-y-1">
                        {inq.drivingExperience && (
                          <p>
                            <strong className="text-neutral-400">Experience:</strong> {inq.drivingExperience}
                          </p>
                        )}
                        {inq.message && (
                          <p>
                            <strong className="text-neutral-400">Customer Note:</strong> {inq.message}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Internal Admin Note */}
                    <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                      <input
                        type="text"
                        defaultValue={inq.notes || ""}
                        placeholder="Add internal admin notes (e.g. docs verified, deposit received)..."
                        onBlur={(e) =>
                          handleUpdateInquiryStatus(inq.id, inq.status, e.target.value)
                        }
                        className="w-full px-3 py-1.5 bg-black/50 border border-white/10 rounded-xl text-xs text-neutral-300 placeholder-neutral-600 focus:outline-none focus:border-white/30"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 rounded-3xl bg-white/[0.02] border border-white/10 text-neutral-400 text-sm">
                No inquiries found matching current filters.
              </div>
            )}
          </div>
        )}

        {/* TAB 2: BIKE FLEET MANAGEMENT */}
        {activeTab === "bikes" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((bike) => (
              <div
                key={bike.id}
                className="rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    className="relative h-48 w-full bg-neutral-950"
                    style={{ position: "relative" }}
                  >
                    <Image
                      src={bike.images[0] || ""}
                      alt={bike.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/70 text-white backdrop-blur-md border border-white/20">
                        {bike.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <button
                        onClick={() => handleToggleBikeAvailability(bike)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md transition-colors ${
                          bike.isAvailable
                            ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/30"
                            : "bg-neutral-900/90 text-neutral-400 border-neutral-700"
                        }`}
                      >
                        {bike.isAvailable ? "Available" : "Booked"}
                      </button>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold mb-1">
                      {bike.brand} · {bike.engineCc} CC
                    </div>
                    <h4 className="text-lg font-bold text-white uppercase italic tracking-wide">
                      {bike.name}
                    </h4>
                    <p className="text-xs text-neutral-400 line-clamp-2 mt-1 mb-4">
                      {bike.shortDescription}
                    </p>

                    <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
                      <span className="text-base font-black text-white">
                        ₹{bike.pricePerDay.toLocaleString()}
                        <span className="text-xs text-neutral-400 font-normal"> /day</span>
                      </span>
                      <span className="text-xs text-neutral-400">
                        Dep: ₹{bike.securityDeposit.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 grid grid-cols-2 gap-3 border-t border-white/5 mt-4">
                  <button
                    onClick={() => openEditBikeModal(bike)}
                    className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-white/5 hover:bg-white/15 border border-white/10 text-white transition-colors"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDeleteBike(bike.id)}
                    className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider bg-red-950/30 hover:bg-red-900/50 border border-red-500/20 text-red-300 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add / Edit Motorcycle Modal */}
      {bikeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div
            onClick={() => setBikeModalOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <div className="relative w-full max-w-2xl bg-[#0e0e0e] border border-white/20 rounded-3xl p-6 sm:p-8 z-10 my-8 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <h3 className="text-xl font-black text-white uppercase italic">
                {editingBike ? "Edit Motorcycle" : "Add New Motorcycle"}
              </h3>
              <button
                onClick={() => setBikeModalOpen(false)}
                className="p-1.5 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBike} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    Motorcycle Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={bikeFormData.name}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, name: e.target.value })
                    }
                    placeholder="e.g. BMW R 1250 GS Adventure"
                    className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    Brand *
                  </label>
                  <input
                    type="text"
                    required
                    value={bikeFormData.brand}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, brand: e.target.value })
                    }
                    placeholder="e.g. BMW Motorrad"
                    className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    Category *
                  </label>
                  <select
                    value={bikeFormData.category}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, category: e.target.value as BikeCategory })
                    }
                    className="w-full px-3 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                  >
                    <option value="Sports">Sports</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Cruiser">Cruiser</option>
                    <option value="Touring">Touring</option>
                    <option value="Naked">Naked</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    Engine CC *
                  </label>
                  <input
                    type="number"
                    required
                    value={bikeFormData.engineCc}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, engineCc: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    Model Year
                  </label>
                  <input
                    type="number"
                    value={bikeFormData.modelYear}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, modelYear: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    Rental Price / Day (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={bikeFormData.pricePerDay}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, pricePerDay: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                    Security Deposit (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={bikeFormData.securityDeposit}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, securityDeposit: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                  Main Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={bikeFormData.imageUrl}
                  onChange={(e) =>
                    setBikeFormData({ ...bikeFormData, imageUrl: e.target.value })
                  }
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                  Short Highlight Description *
                </label>
                <input
                  type="text"
                  required
                  value={bikeFormData.shortDescription}
                  onChange={(e) =>
                    setBikeFormData({ ...bikeFormData, shortDescription: e.target.value })
                  }
                  placeholder="e.g. The undeniable king of overland adventure touring."
                  className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                  Full Detailed Description
                </label>
                <textarea
                  rows={3}
                  value={bikeFormData.description}
                  onChange={(e) =>
                    setBikeFormData({ ...bikeFormData, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                  Key Features (comma-separated)
                </label>
                <input
                  type="text"
                  value={bikeFormData.featuresStr}
                  onChange={(e) =>
                    setBikeFormData({ ...bikeFormData, featuresStr: e.target.value })
                  }
                  placeholder="Cornering ABS, Traction Control, Quickshifter, TFT Display"
                  className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-neutral-300">
                  <input
                    type="checkbox"
                    checked={bikeFormData.isAvailable}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, isAvailable: e.target.checked })
                    }
                    className="rounded bg-black border-white/20"
                  />
                  <span>Mark Available</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs text-neutral-300">
                  <input
                    type="checkbox"
                    checked={bikeFormData.featured}
                    onChange={(e) =>
                      setBikeFormData({ ...bikeFormData, featured: e.target.checked })
                    }
                    className="rounded bg-black border-white/20"
                  />
                  <span>Featured / Signature Fleet</span>
                </label>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setBikeModalOpen(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingBike}
                  className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-neutral-200"
                >
                  {savingBike ? "Saving..." : "Save Motorcycle"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

