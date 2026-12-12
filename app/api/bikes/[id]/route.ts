import { NextResponse } from "next/server";
import { getBikeById, updateBike, deleteBike } from "@/lib/db";
import { isAuthenticatedAdmin } from "@/lib/auth";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const bike = await getBikeById(id);
    if (!bike) {
      return NextResponse.json({ success: false, error: "Motorcycle not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: bike });
  } catch (error) {
    console.error("GET /api/bikes/[id] error:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const isAuthed = await isAuthenticatedAdmin();
    if (!isAuthed) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const updates = await request.json();
    const updated = await updateBike(id, updates);

    if (!updated) {
      return NextResponse.json({ success: false, error: "Motorcycle not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("PUT /api/bikes/[id] error:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const isAuthed = await isAuthenticatedAdmin();
    if (!isAuthed) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const success = await deleteBike(id);
    if (!success) {
      return NextResponse.json({ success: false, error: "Motorcycle not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Motorcycle removed" });
  } catch (error) {
    console.error("DELETE /api/bikes/[id] error:", error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

