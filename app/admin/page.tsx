import { redirect } from "next/navigation";
import { isAuthenticatedAdmin } from "@/lib/auth";
import { getBikes, getInquiries } from "@/lib/db";
import AdminDashboardClient from "./AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard | DREAM RIDE",
};

export default async function AdminPage() {
  const isAuthed = await isAuthenticatedAdmin();
  if (!isAuthed) {
    redirect("/admin/login");
  }

  const bikes = await getBikes();
  const inquiries = await getInquiries();

  return <AdminDashboardClient initialBikes={bikes} initialInquiries={inquiries} />;
}

