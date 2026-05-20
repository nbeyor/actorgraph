import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function Home({ searchParams }: { searchParams?: { q?: string }}) {
  const q = searchParams?.q || '';
  const actors = await prisma.actor.findMany({ where: { isPublished: true, OR: [{ handle: { contains: q } }, { displayName: { contains: q } }] }, orderBy: { graphPoints: 'desc' } });
  return <div><h1 className="text-2xl font-bold">Public Actor Graph</h1><form className="my-4"><input name="q" defaultValue={q} placeholder="Search handle/name" className="border p-2"/></form><ul className="space-y-2">{actors.map(a=><li key={a.id} className="bg-white p-3 rounded border"><Link href={`/a/${a.handle}`} className="font-semibold">{a.displayName}</Link> @{a.handle} · {a.graphPoints} pts</li>)}</ul></div>;
}
