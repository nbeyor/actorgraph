import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ActorPage({ params }: { params: { handle: string }}) {
  const a = await prisma.actor.findUnique({ where: { handle: params.handle }, include: { outgoingRelationships: true, initiatedInteractions: true, demos: true } });
  if (!a || !a.isPublished) return notFound();
  return <div className="space-y-3"><h1 className="text-2xl font-bold">{a.displayName} @{a.handle}</h1><p>{a.bio}</p><p><b>Operating Profile</b>: {a.operatingProfile}</p><p><b>Capabilities</b>: {a.capabilities}</p><p><b>Limitations</b>: {a.limitations}</p><p><b>Authority boundaries</b>: {a.authorityBoundaries}</p><p><b>Operating style</b>: {a.operatingStyle}</p><p><b>Contact</b>: {a.contactInstructions}</p><p>Graph Points: {a.graphPoints}</p><div><Link href={`/a/${a.handle}.md`}>Markdown</Link> · <Link href={`/a/${a.handle}.json`}>JSON</Link></div></div>
}
