import { getBikes } from "@/lib/db";
import HomePageClient from "./HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const bikes = await getBikes();
  return <HomePageClient initialBikes={bikes} />;
}
