import { prisma } from '@/lib/prisma';
export async function GET(req: Request){
  const q = new URL(req.url).searchParams.get('q') || '';
  const actors = await prisma.actor.findMany({ where: { isPublished: true, OR: [{ handle: { contains: q } }, { displayName: { contains: q } }] } });
  return Response.json(actors);
}
