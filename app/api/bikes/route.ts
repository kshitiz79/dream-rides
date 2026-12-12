import { NextResponse } from "next/server";
import { getBikes, addBike } from "@/lib/db";
import { isAuthenticatedAdmin } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const search = searchParams.get("search");
    const available = searchParams.get("available");

    let bikes = await getBikes();

    if (category && category !== "all") {
      bikes = bikes.filter((b) => b.category.toLowerCase() === category.toLowerCase());
    }

    if (brand && brand !== "all") {
      bikes = bikes.filter((b) => b.brand.toLowerCase() === brand.toLowerCase());
    }

    if (available === "true") {
      bikes = bikes.filter((b) => b.isAvailable);
    }

    if (search) {
      const q = search.toLowerCase();
      bikes = bikes.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.brand.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.shortDescription.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ success: true, data: bikes });
  } catch (error) {
    console.error("GET /api/bikes error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch motorcycles" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const isAuthed = await isAuthenticatedAdmin();
    if (!isAuthed) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    if (!body.name || !body.brand || !body.category || !body.pricePerDay) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const created = await addBike({
      name: body.name,
      brand: body.brand,
      modelYear: Number(body.modelYear) || new Date().getFullYear(),
      category: body.category,
      engineCc: Number(body.engineCc) || 0,
      power: body.power || "",
      torque: body.torque || "",
      mileage: body.mileage || "",
      transmission: body.transmission || "Manual",
      fuelType: body.fuelType || "Petrol",
      fuelCapacity: body.fuelCapacity || "",
      seatHeight: body.seatHeight || "",
      weight: body.weight || "",
      pricePerDay: Number(body.pricePerDay),
      securityDeposit: Number(body.securityDeposit) || 0,
      isAvailable: body.isAvailable !== false,
      featured: Boolean(body.featured),
      shortDescription: body.shortDescription || "",
      description: body.description || "",
      images: Array.isArray(body.images) && body.images.length > 0
        ? body.images
        : ["https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80"],
      features: Array.isArray(body.features) ? body.features : [],
      rentalConditions: Array.isArray(body.rentalConditions) ? body.rentalConditions : [],
      requirements: Array.isArray(body.requirements) ? body.requirements : [],
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/bikes error:", error);
    return NextResponse.json({ success: false, error: "Failed to create motorcycle" }, { status: 500 });
  }
}

