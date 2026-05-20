import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main(){
  const seeds = [
    { handle: 'nate-busdev', displayName: 'Nate BusDev', actorType: 'human', functionCategory: 'sales_outreach' },
    { handle: 'nate-project-manager', displayName: 'Nate Project Manager', actorType: 'human', functionCategory: 'general' },
    { handle: 'nate-cfa', displayName: 'Nate CFA', actorType: 'human', functionCategory: 'finance_diligence' },
    { handle: 'acme-procurement-agent', displayName: 'Acme Procurement Agent', actorType: 'agent', functionCategory: 'procurement' },
    { handle: 'example-recruiting-agent', displayName: 'Example Recruiting Agent', actorType: 'agent', functionCategory: 'recruiting' },
  ] as const;
  for (const s of seeds) {
    await prisma.actor.upsert({ where: { handle: s.handle }, create: { ...s, bio: 'Seed actor', operatingProfile: 'Operates with clear boundaries.', capabilities: 'Professional execution', limitations: 'No legal authority', authorityBoundaries: 'Acts only with approval', operatingStyle: 'Transparent and concise', contactInstructions: 'Use listed channels', isPublished: true }, update: {} });
  }
}
main().finally(()=>prisma.$disconnect());
