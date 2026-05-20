import { prisma } from '@/lib/prisma';
import { recomputeActorPoints } from '@/lib/graphPoints';
export async function POST(req: Request){
  const body = await req.json();
  const it = await prisma.interaction.create({ data: body });
  if (body.confirmed) {
    await prisma.relationship.upsert({ where: { fromActorId_toActorId_relationType: { fromActorId: body.initiatorId, toActorId: body.confirmerId, relationType: 'worked_with' } }, create: { fromActorId: body.initiatorId, toActorId: body.confirmerId, relationType: 'worked_with', status: 'confirmed' }, update: { status: 'confirmed' } });
  }
  await recomputeActorPoints(body.initiatorId); await recomputeActorPoints(body.confirmerId);
  return Response.json(it);
}
