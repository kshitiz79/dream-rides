import { NextResponse } from "next/server";
import { getInquiries, createInquiry } from "@/lib/db";
import { isAuthenticatedAdmin } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const isAuthed = await isAuthenticatedAdmin();
    if (!isAuthed) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const bikeId = searchParams.get("bikeId");
    const search = searchParams.get("search");

    let list = await getInquiries();

    if (status && status !== "all") {
      list = list.filter((i) => i.status.toLowerCase() === status.toLowerCase());
    }

    if (bikeId && bikeId !== "all") {
      list = list.filter((i) => i.bikeId === bikeId);
    }

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (i) =>
          i.customerName.toLowerCase().includes(q) ||
          i.phoneNumber.toLowerCase().includes(q) ||
          i.email.toLowerCase().includes(q) ||
          i.referenceId.toLowerCase().includes(q) ||
          i.bikeName.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    console.error("GET /api/inquiries error:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      customerName,
      phoneNumber,
      email,
      bikeId,
      bikeName,
      rentalStartDate,
      rentalEndDate,
      pickupLocation,
      pickupTime,
      drivingExperience,
      message,
    } = body;

    // Field validations
    if (!customerName || !customerName.trim()) {
      return NextResponse.json(
        { success: false, error: "Full name is required." },
        { status: 400 }
      );
    }

    if (!phoneNumber || !phoneNumber.trim()) {
      return NextResponse.json(
        { success: false, error: "Phone number is required." },
        { status: 400 }
      );
    }

    // Validate Indian mobile numbers (allows +91 or raw 10 digits starting with 6, 7, 8, or 9)
    const cleanedPhone = phoneNumber.replace(/[\s-]/g, "");
    const indianPhoneRegex = /^(?:\+91|91)?[6789]\d{9}$/;
    if (!indianPhoneRegex.test(cleanedPhone)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a valid 10-digit Indian mobile number (e.g., 9820112233).",
        },
        { status: 400 }
      );
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!rentalStartDate || !rentalEndDate) {
      return NextResponse.json(
        { success: false, error: "Rental start and end dates are required." },
        { status: 400 }
      );
    }

    const startDate = new Date(rentalStartDate);
    const endDate = new Date(rentalEndDate);
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return NextResponse.json(
        { success: false, error: "Invalid date format." },
        { status: 400 }
      );
    }

    if (endDate < startDate) {
      return NextResponse.json(
        { success: false, error: "Rental end date cannot be earlier than start date." },
        { status: 400 }
      );
    }

    if (!pickupLocation || !pickupLocation.trim()) {
      return NextResponse.json(
        { success: false, error: "Please select or provide a pickup location." },
        { status: 400 }
      );
    }

    const inquiry = await createInquiry({
      customerName,
      phoneNumber: cleanedPhone.startsWith("+91") ? cleanedPhone : `+91${cleanedPhone.replace(/^0+/, "")}`,
      email,
      bikeId: bikeId || "general",
      bikeName: bikeName || "General Fleet Inquiry",
      rentalStartDate,
      rentalEndDate,
      pickupLocation,
      pickupTime,
      drivingExperience,
      message,
    });

    return NextResponse.json({
      success: true,
      data: inquiry,
      message: "Your DREAM RIDE inquiry has been received! Our team will contact you shortly to help you find your perfect ride.",
    }, { status: 201 });
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return NextResponse.json({ success: false, error: "Failed to submit inquiry" }, { status: 500 });
  }
}

