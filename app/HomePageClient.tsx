"use client";

import { useState } from "react";
import { Motorcycle } from "@/lib/types";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InventorySection from "@/components/InventorySection";
import HowItWorks from "@/components/HowItWorks";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import InquiryModal from "@/components/InquiryModal";

interface HomePageClientProps {
  initialBikes: Motorcycle[];
}

export default function HomePageClient({ initialBikes }: HomePageClientProps) {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedBike, setSelectedBike] = useState<Motorcycle | null>(null);

  const handleOpenGeneralInquiry = () => {
    setSelectedBike(null);
    setInquiryModalOpen(true);
  };

  const handleEnquireBike = (bike: Motorcycle) => {
    setSelectedBike(bike);
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f5] flex flex-col selection:bg-white selection:text-black">
      <Navbar onOpenInquiry={handleOpenGeneralInquiry} />

      <main className="flex-1">
        <Hero onOpenInquiry={handleOpenGeneralInquiry} />
        <InventorySection
          initialBikes={initialBikes}
          onEnquire={handleEnquireBike}
        />
        <HowItWorks />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        selectedBike={selectedBike}
        bikes={initialBikes}
      />
    </div>
  );
}

