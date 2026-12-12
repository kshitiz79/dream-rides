"use client";

import { useState, useMemo } from "react";
import { Search, Filter, SlidersHorizontal, RotateCcw } from "lucide-react";
import { Motorcycle, BikeCategory } from "@/lib/types";
import BikeCard from "./BikeCard";

interface InventorySectionProps {
  initialBikes: Motorcycle[];
  onEnquire: (bike: Motorcycle) => void;
}

export default function InventorySection({
  initialBikes,
  onEnquire,
}: InventorySectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [priceSort, setPriceSort] = useState<"none" | "asc" | "desc">("none");
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [engineFilter, setEngineFilter] = useState<string>("all");

  // Derive unique categories and brands
  const categories: BikeCategory[] = ["Adventure", "Sports", "Cruiser", "Naked", "Touring"];
  const brands = useMemo(() => {
    const set = new Set(initialBikes.map((b) => b.brand));
    return Array.from(set).sort();
  }, [initialBikes]);

  // Filtered bikes
  const filteredBikes = useMemo(() => {
    return initialBikes.filter((bike) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          bike.name.toLowerCase().includes(q) ||
          bike.brand.toLowerCase().includes(q) ||
          bike.category.toLowerCase().includes(q) ||
          bike.shortDescription.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Category
      if (selectedCategory !== "all" && bike.category !== selectedCategory) {
        return false;
      }

      // Brand
      if (selectedBrand !== "all" && bike.brand !== selectedBrand) {
        return false;
      }

      // Availability
      if (onlyAvailable && !bike.isAvailable) {
        return false;
      }

      // Engine Capacity
      if (engineFilter === "under-700" && bike.engineCc >= 700) return false;
      if (engineFilter === "700-1100" && (bike.engineCc < 700 || bike.engineCc > 1100)) return false;
      if (engineFilter === "over-1100" && bike.engineCc <= 1100) return false;

      return true;
    }).sort((a, b) => {
      if (priceSort === "asc") return a.pricePerDay - b.pricePerDay;
      if (priceSort === "desc") return b.pricePerDay - a.pricePerDay;
      return 0;
    });
  }, [
    initialBikes,
    searchQuery,
    selectedCategory,
    selectedBrand,
    onlyAvailable,
    engineFilter,
    priceSort,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedBrand("all");
    setPriceSort("none");
    setOnlyAvailable(false);
    setEngineFilter("all");
  };

  const isFiltering =
    searchQuery !== "" ||
    selectedCategory !== "all" ||
    selectedBrand !== "all" ||
    priceSort !== "none" ||
    onlyAvailable ||
    engineFilter !== "all";

  return (
    <section id="inventory" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-widest text-neutral-300 mb-4">
            <Filter className="w-3.5 h-3.5" />
            <span>Curated Inventory</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mb-4">
            EXPLORE OUR MOTORCYCLES
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            From cross-country adventure machines to razor-sharp superbikes and timeless American cruisers. Handpicked for peak road thrill.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="p-6 rounded-3xl bg-neutral-900/50 border border-white/10 backdrop-blur-xl mb-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your dream motorcycle..."
                className="w-full pl-11 pr-4 py-3 bg-black/60 border border-white/15 rounded-2xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>

            {/* Category Dropdown */}
            <div className="md:col-span-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-3 bg-black/60 border border-white/15 rounded-2xl text-xs uppercase tracking-wider text-neutral-200 focus:outline-none focus:border-white/40"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Brand Dropdown */}
            <div className="md:col-span-2">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3.5 py-3 bg-black/60 border border-white/15 rounded-2xl text-xs uppercase tracking-wider text-neutral-200 focus:outline-none focus:border-white/40"
              >
                <option value="all">All Brands</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-2">
              <select
                value={priceSort}
                onChange={(e) => setPriceSort(e.target.value as "none" | "asc" | "desc")}
                className="w-full px-3.5 py-3 bg-black/60 border border-white/15 rounded-2xl text-xs uppercase tracking-wider text-neutral-200 focus:outline-none focus:border-white/40"
              >
                <option value="none">Sort by Price</option>
                <option value="asc">Price: Low to High</option>
                <option value="desc">Price: High to Low</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="md:col-span-1 flex justify-center">
              {isFiltering && (
                <button
                  onClick={resetFilters}
                  title="Reset all filters"
                  className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Secondary Quick Filter Pills */}
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-neutral-400 text-[11px] uppercase tracking-wider font-semibold mr-1">
                Engine:
              </span>
              <button
                onClick={() => setEngineFilter("all")}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${
                  engineFilter === "all"
                    ? "bg-white text-black font-semibold"
                    : "bg-white/5 text-neutral-300 hover:bg-white/10"
                }`}
              >
                All CC
              </button>
              <button
                onClick={() => setEngineFilter("under-700")}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${
                  engineFilter === "under-700"
                    ? "bg-white text-black font-semibold"
                    : "bg-white/5 text-neutral-300 hover:bg-white/10"
                }`}
              >
                &lt; 700 CC
              </button>
              <button
                onClick={() => setEngineFilter("700-1100")}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${
                  engineFilter === "700-1100"
                    ? "bg-white text-black font-semibold"
                    : "bg-white/5 text-neutral-300 hover:bg-white/10"
                }`}
              >
                700 - 1100 CC
              </button>
              <button
                onClick={() => setEngineFilter("over-1100")}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${
                  engineFilter === "over-1100"
                    ? "bg-white text-black font-semibold"
                    : "bg-white/5 text-neutral-300 hover:bg-white/10"
                }`}
              >
                1100+ CC
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer select-none text-neutral-300">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="rounded bg-black border-white/20 text-white focus:ring-0"
                />
                <span className="text-xs">Show Available Only</span>
              </label>
            </div>
          </div>
        </div>

        {/* Motorcycle Grid */}
        {filteredBikes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBikes.map((bike) => (
              <BikeCard key={bike.id} bike={bike} onEnquire={onEnquire} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-4 rounded-3xl bg-white/[0.02] border border-white/10">
            <SlidersHorizontal className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white uppercase italic">
              No Motorcycles Match Your Criteria
            </h3>
            <p className="text-neutral-400 text-sm mt-2 max-w-md mx-auto">
              Try adjusting your search terms or clearing the active filters to see all available bikes.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 px-6 py-2.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

