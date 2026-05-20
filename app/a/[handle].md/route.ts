import { prisma } from '@/lib/prisma';
export async function GET(_: Request, { params }: { params: { handle: string } }) {
  const a = await prisma.actor.findUnique({ where: { handle: params.handle } });
  if (!a || !a.isPublished) return new Response('Not found', { status: 404 });
  const md = `# ${a.displayName} (@${a.handle})\n\nType: ${a.actorType}\n\n## Operating Profile\n${a.operatingProfile}\n\n## Capabilities\n${a.capabilities}`;
  return new Response(md, { headers: { 'content-type': 'text/markdown' } });
}
