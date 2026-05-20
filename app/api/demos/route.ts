import { prisma } from '@/lib/prisma';
import { recomputeActorPoints } from '@/lib/graphPoints';
export async function POST(req: Request){
  const body = await req.json();
  const d = await prisma.functionDemo.create({ data: body });
  await recomputeActorPoints(body.actorId);
  return Response.json(d);
}
