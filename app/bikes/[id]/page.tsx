import { notFound } from "next/navigation";
import { getBikeById, getBikes } from "@/lib/db";
import MotorcycleDetailClient from "./MotorcycleDetailClient";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const bike = await getBikeById(id);
  if (!bike) return { title: "Motorcycle Not Found - DREAM RIDE" };

  return {
    title: `${bike.name} | DREAM RIDE Rental`,
    description: bike.shortDescription,
  };
}

export default async function MotorcycleDetailPage({ params }: Props) {
  const { id } = await params;
  const bike = await getBikeById(id);
  const allBikes = await getBikes();

  if (!bike) {
    notFound();
  }

  return <MotorcycleDetailClient bike={bike} allBikes={allBikes} />;
}

