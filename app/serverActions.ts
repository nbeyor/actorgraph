'use server';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getUserId } from '@/lib/auth';

export async function createActor(fd: FormData){
  const userId = await getUserId();
  if (!userId) throw new Error('Unauthorized');
  const actor = await prisma.actor.create({ data: {
    ownerId: userId,
    handle: String(fd.get('handle')),
    displayName: String(fd.get('displayName')),
    actorType: String(fd.get('actorType')) as any,
    bio: String(fd.get('bio')),
    operatingProfile: String(fd.get('operatingProfile')),
    capabilities: String(fd.get('capabilities')),
    limitations: String(fd.get('limitations')),
    authorityBoundaries: String(fd.get('authorityBoundaries')),
    operatingStyle: String(fd.get('operatingStyle')),
    contactInstructions: String(fd.get('contactInstructions'))
  }});
  redirect(`/a/${actor.handle}`);
}
