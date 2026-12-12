import fs from "fs";
import path from "path";
import { getStore } from "@netlify/blobs";
import { Motorcycle, Inquiry } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const BIKES_FILE = path.join(DATA_DIR, "bikes.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");
const BLOB_STORE_NAME = "dreamride-data";
const BIKES_BLOB_KEY = "bikes";
const INQUIRIES_BLOB_KEY = "inquiries";

function getBlobsStore() {
  if (!process.env.NETLIFY_BLOBS_CONTEXT && !process.env.NETLIFY) {
    return null;
  }
  try {
    return getStore(BLOB_STORE_NAME, { consistency: "strong" });
  } catch {
    return null;
  }
}

function ensureDirectoryExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

const INITIAL_BIKES: Motorcycle[] = [
  {
    id: "dr-bmw-r1250gs",
    name: "BMW R 1250 GS Adventure",
    brand: "BMW Motorrad",
    modelYear: 2024,
    category: "Adventure",
    engineCc: 1254,
    power: "136 HP @ 7,750 RPM",
    torque: "143 Nm @ 6,250 RPM",
    mileage: "21 km/l",
    transmission: "6-speed with Quickshifter",
    fuelType: "Petrol",
    fuelCapacity: "30 Litres",
    seatHeight: "890 mm",
    weight: "268 kg",
    pricePerDay: 8500,
    securityDeposit: 30000,
    isAvailable: true,
    featured: true,
    shortDescription: "The undeniable king of overland adventure touring. Unmatched endurance, comfort, and technological supremacy.",
    description: "Built for impassable terrain, harsh conditions and remote destinations, the BMW R 1250 GS Adventure is engineered for pure touring mastery. Powered by the legendary Boxer engine with BMW ShiftCam technology, it gives you effortless power across the rev band. Equipped with full luggage capability, electronic dynamic ESA suspension, and riding modes for all terrains.",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "Dynamic Traction Control (DTC) & ABS Pro",
      "BMW ShiftCam Boxer Twin Engine",
      "Electronic Suspension Adjustment (Dynamic ESA)",
      "TFT 6.5\" Display with Full Connectivity",
      "Heated Grips & Cruise Control",
      "Full Aluminum Touring Panniers Set",
    ],
    rentalConditions: [
      "Minimum rider age: 21 years with valid Class MCWG license",
      "Security deposit refundable within 24 hours of inspection",
      "250 km included per day (additional @ ₹25/km)",
      "Standard DOT-certified riding helmets provided on request",
    ],
    requirements: [
      "Original Driving License",
      "Government Photo ID (Passport or Aadhaar)",
      "Refundable Security Deposit via Card/UPI",
    ],
  },
  {
    id: "dr-ducati-panigale-v2",
    name: "Ducati Panigale V2 Black Edition",
    brand: "Ducati",
    modelYear: 2024,
    category: "Sports",
    engineCc: 955,
    power: "155 HP @ 10,750 RPM",
    torque: "104 Nm @ 9,000 RPM",
    mileage: "16 km/l",
    transmission: "6-speed Ducati Quick Shift (DQS) Up/Down",
    fuelType: "Petrol",
    fuelCapacity: "17 Litres",
    seatHeight: "840 mm",
    weight: "176 kg (dry)",
    pricePerDay: 11000,
    securityDeposit: 40000,
    isAvailable: true,
    featured: true,
    shortDescription: "Italian high-performance superbike engineered for razor-sharp precision, track exhilaration, and hypnotic design.",
    description: "The Panigale V2 is a muscular yet compact sports bike of clear-cut lines that convey power without sacrificing typical Ducati superbike flair. Fitted with the 955 cc Superquadro twin-cylinder engine and sophisticated electronics based on a 6-axis inertial platform, it delivers track-grade response paired with modern road confidence.",
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "Superquadro 955cc 90° V-Twin Engine",
      "Ducati Quick Shift (DQS) EVO 2 Up/Down",
      "Cornering ABS EVO & Wheelie Control",
      "Riding Modes: Race, Sport, Street",
      "Full LED headlight with Daytime Running Light",
    ],
    rentalConditions: [
      "Minimum rider age: 24 years",
      "Demonstrated experience with high-capacity supersport motorcycles",
      "200 km included per day (additional @ ₹35/km)",
      "Track usage strictly prohibited on standard rental policy",
    ],
    requirements: [
      "Original Driving License (valid min. 3 years)",
      "Government Photo ID",
      "Refundable Security Deposit",
    ],
  },
  {
    id: "dr-harley-fatboy",
    name: "Harley-Davidson Fat Boy 114",
    brand: "Harley-Davidson",
    modelYear: 2024,
    category: "Cruiser",
    engineCc: 1868,
    power: "94 HP @ 4,750 RPM",
    torque: "155 Nm @ 3,000 RPM",
    mileage: "18 km/l",
    transmission: "6-Speed Cruise Drive",
    fuelType: "Petrol",
    fuelCapacity: "18.9 Litres",
    seatHeight: "675 mm",
    weight: "317 kg",
    pricePerDay: 9500,
    securityDeposit: 35000,
    isAvailable: true,
    featured: true,
    shortDescription: "The legendary fat-custom icon. Massive presence, Milwaukee-Eight 114 rumble, and unforgettable open-highway stance.",
    description: "The original fat custom icon that changed it all. Now with satin chrome finishes and the beefy Milwaukee-Eight 114 V-Twin engine that gives you loads of torque for on-demand power. Distinctive steamroller stance with a 160mm front tire and 240mm rear tire on solid Lakester wheels.",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "Milwaukee-Eight 114 V-Twin Engine (1868cc)",
      "Solid Cast Aluminum Lakester Wheels",
      "High-Performance Front & Rear Suspension",
      "Signature LED Headlamp and Lighting",
      "Keyless Ignition & Security System",
    ],
    rentalConditions: [
      "Minimum rider age: 23 years",
      "Valid motorcycle endorsement",
      "250 km included per day (additional @ ₹30/km)",
    ],
    requirements: [
      "Original Driving License",
      "Government Photo ID",
      "Refundable Security Deposit",
    ],
  },
  {
    id: "dr-kawasaki-ninja-zx10r",
    name: "Kawasaki Ninja ZX-10R",
    brand: "Kawasaki",
    modelYear: 2024,
    category: "Sports",
    engineCc: 998,
    power: "203 HP @ 13,200 RPM",
    torque: "114.9 Nm @ 11,400 RPM",
    mileage: "15 km/l",
    transmission: "6-speed with Kawasaki Quick Shifter (KQS)",
    fuelType: "Petrol",
    fuelCapacity: "17 Litres",
    seatHeight: "835 mm",
    weight: "207 kg",
    pricePerDay: 12500,
    securityDeposit: 45000,
    isAvailable: true,
    featured: false,
    shortDescription: "WorldSBK championship pedigree with exhilarating 200+ horsepower and race-honed aerodynamic winglets.",
    description: "Engineered from championship-winning WorldSBK experience. Aerodynamics with integrated winglets generate significant downforce, while electronic cruise control and integrated riding modes make it shockingly refined even on highway transfers.",
    images: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "In-line Four 998cc DOHC Engine (203 HP)",
      "Integrated Aerodynamic Winglets",
      "Electronic Cruise Control & Launch Control",
      "Brembo M50 Monobloc Brake Calipers",
      "Full Color TFT Instrumentation",
    ],
    rentalConditions: [
      "Minimum rider age: 24 years",
      "Documented experience with litre-class superbikes",
      "200 km included per day (additional @ ₹40/km)",
    ],
    requirements: [
      "Original Driving License",
      "Government Photo ID",
      "Security Deposit",
    ],
  },
  {
    id: "dr-triumph-tiger-900",
    name: "Triumph Tiger 900 Rally Pro",
    brand: "Triumph",
    modelYear: 2024,
    category: "Adventure",
    engineCc: 888,
    power: "108 HP @ 9,500 RPM",
    torque: "90 Nm @ 6,850 RPM",
    mileage: "22 km/l",
    transmission: "6-speed Triumph Shift Assist",
    fuelType: "Petrol",
    fuelCapacity: "20 Litres",
    seatHeight: "860 - 880 mm",
    weight: "201 kg (dry)",
    pricePerDay: 7000,
    securityDeposit: 25000,
    isAvailable: true,
    featured: true,
    shortDescription: "The ultimate middleweight all-road adventure weapon. Agile, thrilling T-plane triple character, and premium off-road kit.",
    description: "Setting the benchmark for maximum off-road capability and sublime all-day road comfort. Powered by Triumph's innovative T-plane triple engine with distinctive firing order, providing twin-like tractability at low revs and triple performance up top.",
    images: [
      "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "888cc T-Plane Triple Engine",
      "Showa Tuned Long-Travel Off-Road Suspension",
      "6 Riding Modes including Off-Road Pro",
      "Heated Rider and Pillion Seats",
      "Triumph Shift Assist (Up and Down)",
    ],
    rentalConditions: [
      "Minimum rider age: 21 years",
      "250 km included per day (additional @ ₹22/km)",
    ],
    requirements: [
      "Original Driving License",
      "Government Photo ID",
      "Security Deposit",
    ],
  },
  {
    id: "dr-re-continental-gt650",
    name: "Royal Enfield Continental GT 650",
    brand: "Royal Enfield",
    modelYear: 2024,
    category: "Naked",
    engineCc: 648,
    power: "47 HP @ 7,250 RPM",
    torque: "52.3 Nm @ 5,650 RPM",
    mileage: "25 km/l",
    transmission: "6-speed with Assist & Slipper Clutch",
    fuelType: "Petrol",
    fuelCapacity: "12.5 Litres",
    seatHeight: "804 mm",
    weight: "211 kg",
    pricePerDay: 3200,
    securityDeposit: 15000,
    isAvailable: true,
    featured: false,
    shortDescription: "Pure cafe-racer charm meets modern parallel-twin refinement. Iconic clip-ons and retro road presence.",
    description: "The Continental GT 650 recaptures the spirit of British cafe racer culture with sculpted tank, eager forward-leaning stance, and the delightful burble of its 270-degree parallel twin engine. Perfect for coastal getaways and stylish weekend rides.",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "648cc Parallel Twin Air-Oil Cooled Engine",
      "Clip-on Handlebars with Cafe Racer Ergonomics",
      "Twin Exhaust with Deep Throaty Soundtrack",
      "ByBre Dual-Channel ABS Braking",
      "Cast Alloy Wheels with Tubeless Tyres",
    ],
    rentalConditions: [
      "Minimum rider age: 20 years",
      "300 km included per day (additional @ ₹15/km)",
    ],
    requirements: [
      "Original Driving License",
      "Government Photo ID",
      "Security Deposit",
    ],
  },
  {
    id: "dr-bmw-s1000rr",
    name: "BMW S 1000 RR M Sport",
    brand: "BMW Motorrad",
    modelYear: 2024,
    category: "Sports",
    engineCc: 999,
    power: "210 HP @ 13,750 RPM",
    torque: "113 Nm @ 11,000 RPM",
    mileage: "15 km/l",
    transmission: "6-speed with Shift Assistant Pro",
    fuelType: "Petrol",
    fuelCapacity: "16.5 Litres",
    seatHeight: "832 mm",
    weight: "193.5 kg",
    pricePerDay: 13500,
    securityDeposit: 50000,
    isAvailable: false,
    featured: true,
    shortDescription: "The definitive superbike standard. 210 horses, M Carbon winglets, and unmatched racetrack dynamics.",
    description: "A superbike of superlativeness. The BMW S 1000 RR with BMW ShiftCam variable valve timing revs up to 14,600 RPM with surgical precision. Featuring M winglets for downforce and an advanced slide control package.",
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "BMW ShiftCam 4-Cylinder (210 HP)",
      "M Carbon Winglets with 17.1 kg downforce",
      "Slide Control & Brake Slide Assist",
      "Dynamic Damping Control (DDC)",
      "6.5\" TFT Display with M GPS Laptrigger",
    ],
    rentalConditions: [
      "Minimum rider age: 25 years with high-performance experience",
      "200 km included per day (additional @ ₹45/km)",
    ],
    requirements: [
      "Original Driving License",
      "Passport/Aadhaar",
      "Security Deposit",
    ],
  },
  {
    id: "dr-ducati-diavel-v4",
    name: "Ducati Diavel V4",
    brand: "Ducati",
    modelYear: 2024,
    category: "Cruiser",
    engineCc: 1158,
    power: "168 HP @ 10,750 RPM",
    torque: "126 Nm @ 7,500 RPM",
    mileage: "16 km/l",
    transmission: "6-speed Ducati Quick Shift (DQS) EVO 2",
    fuelType: "Petrol",
    fuelCapacity: "20 Litres",
    seatHeight: "790 mm",
    weight: "223 kg",
    pricePerDay: 14000,
    securityDeposit: 50000,
    isAvailable: true,
    featured: false,
    shortDescription: "Muscular power cruiser with Granturismo V4 engine. Sculptural design and sports car-rivalling acceleration.",
    description: "Muscular, sporty, exaggerated, and elegant all at once. The Diavel V4 blends features of sports naked and muscle cruisers, propelled by the 168 hp V4 Granturismo with cylinder deactivation technology.",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=1600&q=80",
    ],
    features: [
      "V4 Granturismo 1,158cc Engine (168 HP)",
      "Massive 240/45 Rear Tire on 5-Spoke Alloy",
      "Quad Exhaust Silencers",
      "Cornering ABS, Traction & Wheelie Control",
      "Full LED Matrix Tail Lights",
    ],
    rentalConditions: [
      "Minimum rider age: 24 years",
      "220 km included per day (additional @ ₹40/km)",
    ],
    requirements: [
      "Original Driving License",
      "Photo ID",
      "Security Deposit",
    ],
  },
];

const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: "inq-1730739001",
    referenceId: "DR-2026-8941",
    customerName: "Vikramaditya Rathore",
    phoneNumber: "+919820112233",
    email: "vikram.rathore@example.com",
    bikeId: "dr-bmw-r1250gs",
    bikeName: "BMW R 1250 GS Adventure",
    rentalStartDate: "2026-11-15",
    rentalEndDate: "2026-11-20",
    pickupLocation: "South Mumbai Luxury Hub",
    pickupTime: "10:00 AM",
    drivingExperience: "Over 5 years riding liter-class bikes",
    message: "Planning a coastal ride to Goa with panniers. Need riding jackets and intercom.",
    status: "Contacted",
    notes: "Spoke to client on WhatsApp. Provided document verification requirements. Awaiting payment of deposit.",
    createdAt: "2026-11-04T12:00:00.000Z",
    updatedAt: "2026-11-04T13:30:00.000Z",
  },
  {
    id: "inq-1730739002",
    referenceId: "DR-2026-9042",
    customerName: "Amanpreet Singh",
    phoneNumber: "+919811223344",
    email: "aman.singh@example.com",
    bikeId: "dr-harley-fatboy",
    bikeName: "Harley-Davidson Fat Boy 114",
    rentalStartDate: "2026-11-12",
    rentalEndDate: "2026-11-14",
    pickupLocation: "Bandra West Showroom",
    pickupTime: "11:30 AM",
    drivingExperience: "Experienced cruiser rider",
    message: "Weekend wedding entry ride. Please confirm availability.",
    status: "New",
    notes: "",
    createdAt: "2026-11-04T16:15:00.000Z",
    updatedAt: "2026-11-04T16:15:00.000Z",
  },
];

async function readCollection<T>(blobKey: string, filePath: string, fallback: T[]): Promise<T[]> {
  const store = getBlobsStore();
  if (store) {
    try {
      const existing = (await store.get(blobKey, { type: "json" })) as T[] | null;
      if (Array.isArray(existing)) {
        return existing;
      }

      let seed = fallback;
      if (fs.existsSync(filePath)) {
        try {
          const raw = fs.readFileSync(filePath, "utf-8");
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            seed = parsed;
          }
        } catch {
          seed = fallback;
        }
      }

      await store.setJSON(blobKey, seed);
      return seed;
    } catch (e) {
      console.error(`Error reading blob "${blobKey}":`, e);
    }
  }

  if (!fs.existsSync(filePath)) {
    try {
      ensureDirectoryExists();
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2), "utf-8");
    } catch {
      // Read-only filesystem during build or serverless execution without Blobs
    }
    return fallback;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T[];
  } catch (e) {
    console.error(`Error reading ${path.basename(filePath)}:`, e);
    return fallback;
  }
}

async function writeCollection<T>(blobKey: string, filePath: string, data: T[]): Promise<void> {
  const store = getBlobsStore();
  if (store) {
    await store.setJSON(blobKey, data);
    return;
  }

  ensureDirectoryExists();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function getBikes(): Promise<Motorcycle[]> {
  return readCollection<Motorcycle>(BIKES_BLOB_KEY, BIKES_FILE, INITIAL_BIKES);
}

export async function saveBikes(bikes: Motorcycle[]): Promise<void> {
  await writeCollection<Motorcycle>(BIKES_BLOB_KEY, BIKES_FILE, bikes);
}

export async function getBikeById(id: string): Promise<Motorcycle | undefined> {
  const bikes = await getBikes();
  return bikes.find((b) => b.id === id);
}

export async function addBike(bikeData: Omit<Motorcycle, "id">): Promise<Motorcycle> {
  const bikes = await getBikes();
  const id = `dr-${bikeData.brand.toLowerCase().replace(/[^a-z0-9]/g, "")}-${Date.now().toString(36)}`;
  const newBike: Motorcycle = { ...bikeData, id };
  bikes.unshift(newBike);
  await saveBikes(bikes);
  return newBike;
}

export async function updateBike(id: string, updates: Partial<Motorcycle>): Promise<Motorcycle | null> {
  const bikes = await getBikes();
  const index = bikes.findIndex((b) => b.id === id);
  if (index === -1) return null;
  bikes[index] = { ...bikes[index], ...updates };
  await saveBikes(bikes);
  return bikes[index];
}

export async function deleteBike(id: string): Promise<boolean> {
  const bikes = await getBikes();
  const filtered = bikes.filter((b) => b.id !== id);
  if (filtered.length === bikes.length) return false;
  await saveBikes(filtered);
  return true;
}

export async function getInquiries(): Promise<Inquiry[]> {
  return readCollection<Inquiry>(INQUIRIES_BLOB_KEY, INQUIRIES_FILE, INITIAL_INQUIRIES);
}

export async function saveInquiries(inquiries: Inquiry[]): Promise<void> {
  await writeCollection<Inquiry>(INQUIRIES_BLOB_KEY, INQUIRIES_FILE, inquiries);
}

export async function createInquiry(data: {
  customerName: string;
  phoneNumber: string;
  email: string;
  bikeId: string;
  bikeName: string;
  rentalStartDate: string;
  rentalEndDate: string;
  pickupLocation: string;
  pickupTime?: string;
  drivingExperience?: string;
  message?: string;
}): Promise<Inquiry> {
  const inquiries = await getInquiries();
  const now = new Date().toISOString();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const referenceId = `DR-${new Date().getFullYear()}-${randomSuffix}`;
  const newInquiry: Inquiry = {
    id: `inq-${Date.now()}`,
    referenceId,
    customerName: data.customerName.trim(),
    phoneNumber: data.phoneNumber.trim(),
    email: data.email.trim(),
    bikeId: data.bikeId,
    bikeName: data.bikeName,
    rentalStartDate: data.rentalStartDate,
    rentalEndDate: data.rentalEndDate,
    pickupLocation: data.pickupLocation,
    pickupTime: data.pickupTime || "",
    drivingExperience: data.drivingExperience || "",
    message: data.message || "",
    status: "New",
    notes: "",
    createdAt: now,
    updatedAt: now,
  };

  inquiries.unshift(newInquiry);
  await saveInquiries(inquiries);
  return newInquiry;
}

export async function updateInquiry(
  id: string,
  updates: Partial<Pick<Inquiry, "status" | "notes">>
): Promise<Inquiry | null> {
  const inquiries = await getInquiries();
  const index = inquiries.findIndex((i) => i.id === id);
  if (index === -1) return null;
  inquiries[index] = {
    ...inquiries[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await saveInquiries(inquiries);
  return inquiries[index];
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const inquiries = await getInquiries();
  const filtered = inquiries.filter((i) => i.id !== id);
  if (filtered.length === inquiries.length) return false;
  await saveInquiries(filtered);
  return true;
}

