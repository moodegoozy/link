import { db } from "./db";
import { users, providers, services, reviews } from "@shared/schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");

  // Create test users
  const hashedPassword = await bcrypt.hash("123456", 10);
  
  const [client1] = await db
    .insert(users)
    .values({
      phone: "0501234567",
      password: hashedPassword,
      name: "نورة أحمد",
      role: "client",
    })
    .returning();

  const [provider1User] = await db
    .insert(users)
    .values({
      phone: "0507654321",
      password: hashedPassword,
      name: "سارة محمد",
      role: "provider",
    })
    .returning();

  const [provider2User] = await db
    .insert(users)
    .values({
      phone: "0509876543",
      password: hashedPassword,
      name: "ريم عبدالله",
      role: "provider",
    })
    .returning();

  // Create providers
  const [provider1] = await db
    .insert(providers)
    .values({
      userId: provider1User.id,
      businessName: "صالون سارة للتجميل",
      category: "تجميل",
      bio: "خبرة 8 سنوات في العناية بالبشرة والمكياج الاحترافي",
      experience: 8,
      location: "حي النرجس، الرياض",
      city: "الرياض",
      imageUrl: "https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg",
      rating: "4.9",
      reviewCount: 156,
      status: "approved",
      verified: true,
    })
    .returning();

  const [provider2] = await db
    .insert(providers)
    .values({
      userId: provider2User.id,
      businessName: "ريم لتصفيف الشعر",
      category: "شعر",
      bio: "متخصصة في العناية بالشعر والصبغات الطبيعية",
      experience: 5,
      location: "حي الربوة، جدة",
      city: "جدة",
      imageUrl: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg",
      rating: "4.7",
      reviewCount: 89,
      status: "approved",
      verified: true,
    })
    .returning();

  // Create services
  await db.insert(services).values([
    {
      providerId: provider1.id,
      name: "مكياج عادي",
      description: "مكياج يومي بسيط وطبيعي",
      price: "150",
      duration: 45,
      category: "تجميل",
    },
    {
      providerId: provider1.id,
      name: "مكياج سهرة",
      description: "مكياج احترافي للمناسبات الخاصة",
      price: "350",
      duration: 90,
      category: "تجميل",
    },
    {
      providerId: provider1.id,
      name: "تنظيف بشرة",
      description: "جلسة تنظيف عميق للبشرة",
      price: "200",
      duration: 60,
      category: "عناية",
    },
    {
      providerId: provider2.id,
      name: "قص وتسريح",
      description: "قص وتصفيف الشعر بأحدث الأساليب",
      price: "120",
      duration: 60,
      category: "شعر",
    },
    {
      providerId: provider2.id,
      name: "صبغة كاملة",
      description: "صبغة شعر كاملة بمواد طبيعية",
      price: "400",
      duration: 120,
      category: "شعر",
    },
  ]);

  console.log("Seeding completed!");
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    process.exit(0);
  });
