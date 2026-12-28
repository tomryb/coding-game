import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.lesson.upsert({
    where: { slug: "first-steps" },
    update: {},
    create: {
      slug: "first-steps",
      title: "Pierwsze kroki",
      description: "Pomóż robotowi dotrzeć do gwiazdki.",
      order: 1,
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "sequence" },
    update: {},
    create: {
      slug: "sequence",
      title: "Sekwencja",
      description: "Ułóż instrukcje we właściwej kolejności.",
      order: 2,
    },
  });

  await prisma.childProfile.upsert({
    where: { id: "demo-child" },
    update: {},
    create: { id: "demo-child", name: "Mój profil", color: "#3977F6" },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
