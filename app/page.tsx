import { getBikes } from "@/lib/db";
import HomePageClient from "./HomePageClient";

export default function HomePage() {
  const bikes = getBikes();
  return <HomePageClient initialBikes={bikes} />;
}
