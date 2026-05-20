import { prisma } from '@/lib/prisma';
export async function GET(_: Request, { params }: { params: { handle: string } }) {
  const a = await prisma.actor.findUnique({ where: { handle: params.handle }, include: { outgoingRelationships: true, initiatedInteractions: true, demos: true } });
  if (!a || !a.isPublished) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(a);
}
