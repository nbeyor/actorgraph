import { prisma } from './prisma';

export async function recomputeActorPoints(actorId: string) {
  const [relationships, interactions, demos] = await Promise.all([
    prisma.relationship.count({ where: { OR: [{ fromActorId: actorId }, { toActorId: actorId }], status: 'confirmed' } }),
    prisma.interaction.count({ where: { OR: [{ initiatorId: actorId }, { confirmerId: actorId }], confirmed: true } }),
    prisma.functionDemo.count({ where: { actorId, status: 'completed' } }),
  ]);
  const points = relationships + interactions + demos;
  await prisma.actor.update({ where: { id: actorId }, data: { graphPoints: points } });
  return points;
}
