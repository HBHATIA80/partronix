import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { mobile: "9999999999" },
    update: {},
    create: {
      fullName: "Admin User",
      mobile: "9999999999",
      email: "admin@sparehub.com",
      password: adminPassword,
      address: "Admin Office",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      pincode: "400001",
      userType: "RETAIL",
      status: "APPROVED",
      role: "ADMIN",
    },
  });

  // Create categories
  const categories = [
    { name: "Display", slug: "display", description: "LCD and OLED displays" },
    { name: "Battery", slug: "battery", description: "Original batteries" },
    { name: "Charging Port", slug: "charging-port", description: "Charging connectors" },
    { name: "Camera", slug: "camera", description: "Front and rear cameras" },
    { name: "Back Glass", slug: "back-glass", description: "Rear panels" },
    { name: "Speaker", slug: "speaker", description: "Earpiece and loudspeakers" },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  // Create brands
  const brands = [
    { name: "Apple", slug: "apple" },
    { name: "Samsung", slug: "samsung" },
    { name: "Xiaomi", slug: "xiaomi" },
    { name: "OnePlus", slug: "oneplus" },
    { name: "Vivo", slug: "vivo" },
    { name: "Oppo", slug: "oppo" },
  ];

  for (const brand of brands) {
    await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: {},
      create: brand,
    });
  }

  console.log("✅ Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });