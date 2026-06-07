/**
 * PageCraft database seed
 * Run: npm run seed
 *
 * Creates demo users (one per industry), published landing pages, and payment records.
 * Prints all login credentials to the console.
 */

import dotenv from "dotenv";
import path from "path";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

import { TEMPLATES, getRecommendedTemplate } from "../lib/templates";
import { buildPageFromOnboarding } from "../lib/pageDefaults";
import type { BusinessCategory, OnboardingData } from "../lib/types";

const PASSWORD = "PageCraft@2024";

interface DemoUser {
  email: string;
  name: string;
  businessName: string;
  category: BusinessCategory;
  whatsapp: string;
  templateId?: string;
}

const DEMO_USERS: DemoUser[] = [
  {
    email: "clinic@demo.pagecraft.in",
    name: "Dr. Raj Patel",
    businessName: "Raj Dental Clinic",
    category: "clinic",
    whatsapp: "9876543210",
  },
  {
    email: "restaurant@demo.pagecraft.in",
    name: "Priya Sharma",
    businessName: "Spice Garden Restaurant",
    category: "restaurant",
    whatsapp: "9876543211",
  },
  {
    email: "salon@demo.pagecraft.in",
    name: "Anita Desai",
    businessName: "Glamour Studio Salon",
    category: "salon",
    whatsapp: "9876543212",
  },
  {
    email: "gym@demo.pagecraft.in",
    name: "Vikram Singh",
    businessName: "IronFit Gym",
    category: "gym",
    whatsapp: "9876543213",
  },
  {
    email: "tech@demo.pagecraft.in",
    name: "Arjun Mehta",
    businessName: "Nexus Digital Agency",
    category: "tech",
    whatsapp: "9876543214",
  },
  {
    email: "realestate@demo.pagecraft.in",
    name: "Kavita Rao",
    businessName: "Golden Keys Realty",
    category: "real_estate",
    whatsapp: "9876543215",
  },
  {
    email: "retail@demo.pagecraft.in",
    name: "Suresh Kumar",
    businessName: "Urban Style Boutique",
    category: "retail",
    whatsapp: "9876543216",
  },
  {
    email: "creative@demo.pagecraft.in",
    name: "Meera Joshi",
    businessName: "Lens & Light Photography",
    category: "creative",
    whatsapp: "9876543217",
  },
  {
    email: "education@demo.pagecraft.in",
    name: "Prof. Amit Shah",
    businessName: "BrightMinds Coaching",
    category: "education",
    whatsapp: "9876543218",
  },
  {
    email: "professional@demo.pagecraft.in",
    name: "Adv. Neha Gupta",
    businessName: "Gupta & Associates",
    category: "professional",
    whatsapp: "9876543219",
  },
  {
    email: "admin@demo.pagecraft.in",
    name: "PageCraft Admin",
    businessName: "PageCraft HQ",
    category: "tech",
    whatsapp: "9876543220",
  },
];

function buildOnboarding(user: DemoUser): OnboardingData {
  return {
    fullName: user.name,
    businessName: user.businessName,
    email: user.email,
    whatsapp: user.whatsapp,
    category: user.category,
    services: [
      { name: "Primary Service", description: "Our flagship offering tailored to your needs." },
      { name: "Premium Package", description: "Enhanced service with dedicated support." },
      { name: "Consultation", description: "Free initial consultation with our experts." },
    ],
    social: {
      instagram: `https://instagram.com/${user.businessName.replace(/\s+/g, "").toLowerCase()}`,
      facebook: `https://facebook.com/${user.businessName.replace(/\s+/g, "").toLowerCase()}`,
    },
    about: {
      text: `${user.businessName} has been serving clients with excellence and dedication. We combine industry expertise with a personal approach to deliver outstanding results.`,
      foundingYear: 2015,
      teamSize: "12 professionals",
      mission: "Delivering quality service you can trust.",
    },
    location: {
      address: "42 Business Park, Ahmedabad, Gujarat 380015",
      googleMapsEmbed: "https://maps.google.com/maps?q=Ahmedabad&output=embed",
      workingHours: "Mon-Sat: 9am-7pm | Sun: Closed",
    },
  };
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is not set. Add it to .env.local");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB\n");

  const db = mongoose.connection.db!;
  const usersCol = db.collection("users");
  const pagesCol = db.collection("pages");
  const paymentsCol = db.collection("payments");

  await usersCol.deleteMany({ email: { $regex: /@demo\.pagecraft\.in$/ } });
  await pagesCol.deleteMany({});
  await paymentsCol.deleteMany({});

  const passwordHash = await bcrypt.hash(PASSWORD, 12);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const credentials: Array<{ email: string; password: string; page: string; template: string }> = [];

  console.log(`Seeding ${DEMO_USERS.length} demo users with ${TEMPLATES.length} templates available...\n`);

  for (const demo of DEMO_USERS) {
    const onboarding = buildOnboarding(demo);
    const templateId = demo.templateId || getRecommendedTemplate(demo.category);
    const pageData = buildPageFromOnboarding(onboarding, templateId, appUrl);
    const slug = pageData.slug + (demo.email.startsWith("admin") ? "-hq" : "");

    const userResult = await usersCol.insertOne({
      email: demo.email,
      passwordHash,
      name: demo.name,
      whatsapp: demo.whatsapp,
      isPaid: true,
      planActivatedAt: new Date(),
      onboardingComplete: true,
      onboardingStep: 6,
      onboardingData: onboarding,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const pageResult = await pagesCol.insertOne({
      userId: userResult.insertedId,
      slug,
      status: "published",
      templateId,
      seo: {
        ...pageData.seo,
        canonicalUrl: `${appUrl}/p/${slug}`,
      },
      settings: pageData.settings,
      sections: pageData.sections,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await usersCol.updateOne(
      { _id: userResult.insertedId },
      { $set: { currentPageId: pageResult.insertedId } }
    );

    await paymentsCol.insertOne({
      userId: userResult.insertedId,
      amount: 1000,
      currency: "INR",
      receiverName: process.env.NEXT_PUBLIC_PAYMENT_RECEIVER_NAME || "Dipal Sonone",
      screenshot: "seed-placeholder",
      status: "verified",
      verifiedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    credentials.push({
      email: demo.email,
      password: PASSWORD,
      page: `${appUrl}/p/${slug}`,
      template: templateId,
    });
  }

  // Seed all 10 template variants per industry as draft pages
  // variant 1 = legacy template (already seeded as main page above)
  // variants 2-10 = new unique design systems
  const industries: BusinessCategory[] = [
    "clinic", "restaurant", "salon", "gym", "tech",
    "real_estate", "retail", "creative", "education", "professional",
  ];

  // Renderer names for display
  const rendererNames: Record<number, string> = {
    2: "Split", 3: "Magazine", 4: "Vibrant", 5: "Diagonal",
    6: "Dark", 7: "Minimal", 8: "Centered", 9: "Neon", 10: "Bold",
  };

  let variantCount = 0;
  for (const industry of industries) {
    const demo = DEMO_USERS.find((u) => u.category === industry);
    if (!demo) continue;
    const user = await usersCol.findOne({ email: demo.email });
    if (!user) continue;

    // Create variants 2–10 for each industry
    for (let v = 2; v <= 10; v++) {
      const variantId = `template_${industry}_${v}`;
      const rendererName = rendererNames[v] ?? `Variant ${v}`;
      const onboarding = buildOnboarding({ ...demo, businessName: `${demo.businessName} — ${rendererName}` });
      const pageData = buildPageFromOnboarding(onboarding, variantId, appUrl);
      const slug = `${industry}-${rendererName.toLowerCase()}-demo`;

      // Skip if slug already exists
      const existing = await pagesCol.findOne({ slug });
      if (existing) continue;

      await pagesCol.insertOne({
        userId: user._id,
        slug,
        status: "draft",
        templateId: variantId,
        seo: { ...pageData.seo, canonicalUrl: `${appUrl}/p/${slug}` },
        settings: pageData.settings,
        sections: pageData.sections,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      variantCount++;
    }
  }

  console.log("=".repeat(72));
  console.log("  PAGE CRAFT — DEMO LOGIN CREDENTIALS");
  console.log("=".repeat(72));
  console.log(`  Password (all accounts): ${PASSWORD}\n`);
  console.log("  Email                          | Industry       | Live Page");
  console.log("  " + "-".repeat(68));
  for (const c of credentials) {
    const industry = c.email.split("@")[0].padEnd(30);
    console.log(`  ${c.email.padEnd(32)} | ${industry} | ${c.page}`);
  }
  console.log("\n" + "=".repeat(72));
  console.log(`  Templates in registry: ${TEMPLATES.length}`);
  console.log(`  Published pages: ${credentials.length}`);
  console.log(`  Draft variant pages (all 10 designs × 10 industries): ${variantCount}`);
  console.log("=".repeat(72));
  console.log("\nSeed complete. Login at http://localhost:3000/auth/login\n");

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
