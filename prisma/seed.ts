import { PrismaClient, JobStatus, ApplicationStatus, VerificationStatus, UserRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Seed job categories
  const categories = [
    { name: 'المطاعم والكافيهات', slug: 'restaurants-cafes' },
    { name: 'المحلات والتجارة', slug: 'shops-trade' },
    { name: 'الشركات والمكاتب', slug: 'companies-offices' },
    { name: 'المصانع والإنتاج', slug: 'factories-production' },
    { name: 'الأمن والحراسة', slug: 'security-guard' },
    { name: 'الحرف والخدمات', slug: 'crafts-services' },
  ];

  for (const cat of categories) {
    await prisma.jobCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  // Seed locations (Damietta & Mansoura governorates)
  const locations = [
    { governorate: 'دمياط', city: 'دمياط' },
    { governorate: 'دمياط', city: 'جمصة' },
    { governorate: 'دمياط', city: 'كفر البطيخ' },
    { governorate: 'دمياط', city: 'دمياط الجديدة' },
    { governorate: 'الدقهلية', city: 'المنصورة' },
  ];

  for (const loc of locations) {
    await prisma.location.upsert({
      where: { id: 'temp' },
      update: {},
      create: { ...loc, id: 'temp' },
    });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });