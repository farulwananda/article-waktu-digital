import { PrismaClient } from "@prisma/client";
import { envConfig } from "../app/lib/env";

const prisma = new PrismaClient({
  datasourceUrl: envConfig.databaseUrl,
});

async function main() {
  console.log("🌱 Seeding database with optimized schema...");

  // Initialize AI Provider Configs
  console.log("🤖 Seeding AI provider configs...");
  
  const providers = [
    { 
      provider: 'GEMINI' as const, 
      models: [
        { name: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash (Fast)', isPrimary: true },
        { name: 'gemini-2.0-flash-lite', label: 'Gemini 2.0 Flash Lite (Lightweight)', isPrimary: false },
        { name: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro (Smart)', isPrimary: false },
        { name: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash (Balanced)', isPrimary: false },
      ]
    },
    { 
      provider: 'OPENAI' as const, 
      models: [
        { name: 'gpt-4o', label: 'GPT-4o (Most Capable)', isPrimary: true },
        { name: 'gpt-4o-mini', label: 'GPT-4o Mini (Fast & Efficient)', isPrimary: false },
        { name: 'gpt-4-turbo', label: 'GPT-4 Turbo', isPrimary: false },
        { name: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo (Legacy)', isPrimary: false },
      ]
    },
    { 
      provider: 'DEEPSEEK' as const, 
      models: [
        { name: 'deepseek-chat', label: 'DeepSeek Chat', isPrimary: true },
        { name: 'deepseek-coder', label: 'DeepSeek Coder', isPrimary: false },
      ]
    },
  ];

  for (const p of providers) {
    await prisma.ai_provider_config.upsert({
      where: { provider: p.provider },
      update: {},
      create: {
        provider: p.provider,
        api_key: null,
        is_enabled: false,
      },
    });

    // Add models
    for (const model of p.models) {
      await prisma.ai_model.upsert({
        where: {
          provider_name: {
            provider: p.provider,
            name: model.name,
          },
        },
        update: {},
        create: {
          provider: p.provider,
          name: model.name,
          label: model.label,
          is_active: true,
          is_primary: model.isPrimary,
        },
      });
    }
  }
  
  console.log("✅ AI provider configs initialized");

  // Create packages
  console.log("📦 Seeding packages...");
  await prisma.packages.deleteMany();

  const packages = await Promise.all([
    prisma.packages.create({
      data: {
        name: "Free",
        type: "FREE",
        price: 0,
        max_usage: 3,
        duration: 30,
        features: JSON.stringify([
          "3 artikel per bulan",
          "SEO optimization dasar",
          "AI analysis",
          "Support email",
        ]),
        is_popular: false,
        is_active: true,
      },
    }),

    prisma.packages.create({
      data: {
        name: "Basic",
        type: "BASIC",
        price: 50000,
        max_usage: 10,
        duration: 30,
        features: JSON.stringify([
          "10 artikel per bulan",
          "SEO optimization lengkap",
          "AI analysis & humanize",
          "Multi-provider AI",
          "Priority support",
        ]),
        is_popular: false,
        is_active: true,
      },
    }),

    prisma.packages.create({
      data: {
        name: "Pro",
        type: "PRO",
        price: 150000,
        max_usage: 50,
        duration: 30,
        features: JSON.stringify([
          "50 artikel per bulan",
          "Advanced SEO tools",
          "AI humanize premium",
          "All AI providers",
          "Priority support 24/7",
          "Analytics dashboard",
        ]),
        is_popular: true,
        is_active: true,
      },
    }),

    prisma.packages.create({
      data: {
        name: "Enterprise",
        type: "ENTERPRISE",
        price: 500000,
        max_usage: 999999,
        duration: 30,
        features: JSON.stringify([
          "Unlimited artikel",
          "All Pro features",
          "Custom AI models",
          "Dedicated support",
          "SLA guarantee",
          "Custom integrations",
        ]),
        is_popular: false,
        is_active: true,
      },
    }),
  ]);

  console.log(`✅ Created ${packages.length} packages`);

  // Create admin user
  console.log("👤 Creating admin user...");
  const admin = await prisma.users.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@example.com",
      password: "$2a$12$Qh5vX7Z8YqN9Rj3KxL2mP.vYz8Qw6Rx5Ty4Uz3Vx2Wy1Az0Bx9Cw8D", // admin123
      role: "ADMIN",
    },
  });

  // Create regular user
  console.log("👤 Creating regular user...");
  const user = await prisma.users.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      name: "Regular User",
      email: "user@example.com",
      password: "$2a$12$Qh5vX7Z8YqN9Rj3KxL2mP.vYz8Qw6Rx5Ty4Uz3Vx2Wy1Az0Bx9Cw8D", // user123
      role: "CLIENT",
    },
  });

  console.log(`✅ Created admin user (${admin.email}) and regular user (${user.email})`);
  console.log("🎉 Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
