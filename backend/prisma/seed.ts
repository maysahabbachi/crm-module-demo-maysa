import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seeding de la base de données...');

  await prisma.opportunity.deleteMany({});
  await prisma.client.deleteMany({});

  const companyClient = await prisma.client.create({
    data: {
      type: 'COMPANY',
      email: 'contact@acme.corp',
      phone: '+33123456789',
      companyName: 'ACME Corporation',
      siret: '12345678900012',
    },
  });

  const individualClient = await prisma.client.create({
    data: {
      type: 'INDIVIDUAL',
      email: 'maysa.dev@gmail.com',
      phone: '+33698765432',
      firstName: 'Maysa',
      lastName: 'Habbachi',
    },
  });

  await prisma.opportunity.create({
    data: {
      title: 'Contrat Serveurs Cloud ACME',
      amount: 15000,
      stage: 'NEGOTIATION', 
      expectedClose: new Date('2025-01-15'), 
      lastActivityAt: new Date(),
      clientId: companyClient.id,
    },
  });

  const pastDate = new Date();
  pastDate.setDate(pastDate.getDate() - 40); 

  await prisma.opportunity.create({
    data: {
      title: 'Audit Sécurité Particulier',
      amount: 2500,
      stage: 'PROSPECTING', 
      expectedClose: new Date('2026-12-30'), 
      lastActivityAt: pastDate, 
      clientId: individualClient.id,
    },
  });

  await prisma.opportunity.create({
    data: {
      title: 'Migration Base de données',
      amount: 8500,
      stage: 'WON', 
      expectedClose: new Date(),
      lastActivityAt: new Date(),
      clientId: companyClient.id,
    },
  });

  console.log('✅ Seeding terminé avec succès ! 3 opportunités créées.');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });