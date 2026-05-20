import { prisma } from '@/lib/prisma';
import { recomputeActorPoints } from '@/lib/graphPoints';
export async function POST(req: Request){
  const body = await req.json();
  const rel = await prisma.relationship.upsert({ where: { fromActorId_toActorId_relationType: { fromActorId: body.fromActorId, toActorId: body.toActorId, relationType: body.relationType } }, create: body, update: { status: body.status } });
  await recomputeActorPoints(body.fromActorId); await recomputeActorPoints(body.toActorId);
  return Response.json(rel);
}
