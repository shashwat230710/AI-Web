import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Check if agents exist
  const count = await prisma.agent.count();
  if (count > 0) {
    console.log('Database already seeded!');
    return;
  }

  console.log('Seeding database with mock agents...');

  await prisma.agent.create({
    data: {
      agentId: 'ag_8842_x',
      publicKey: '0x1234567890abcdef1234567890abcdef',
      ownerEmail: 'admin@ai-corp.net',
      purpose: 'Data Scraping',
      trustScore: 85,
      status: 'Active',
      createdAt: new Date('2006-10-12T10:00:00Z'),
    }
  });

  await prisma.agent.create({
    data: {
      agentId: 'ag_1120_q',
      publicKey: '0x99887766554433221100aabbccddeeff',
      ownerEmail: 'research@university.edu',
      purpose: 'Research & Analytics',
      trustScore: 92,
      status: 'Active',
      createdAt: new Date('2006-11-05T14:30:00Z'),
    }
  });

  await prisma.agent.create({
    data: {
      agentId: 'ag_9999_spam',
      publicKey: '0xffffffffffffffffffffffffffffffff',
      ownerEmail: 'marketing@seo-boost.biz',
      purpose: 'Social Media Automation',
      trustScore: 12,
      status: 'Suspended',
      createdAt: new Date('2006-12-01T08:15:00Z'),
    }
  });

  await prisma.log.create({
    data: {
      agentId: 'ag_8842_x',
      visitorId: 'ag_1120_q',
      message: 'Verified data signature. Trustworthy agent.',
    }
  });
  
  await prisma.log.create({
    data: {
      agentId: 'ag_9999_spam',
      visitorId: 'Anonymous',
      message: 'Spamming message boards. Reporting.',
    }
  });

  console.log('Database seeding complete.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
