import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserId } from '@/lib/auth';
import { getStripe } from '@/lib/stripe';

export async function POST(req: NextRequest){
  const userId = await getUserId();
  if (!userId) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const { actorId } = await req.json();
  const actor = await prisma.actor.findUnique({ where: { id: actorId } });
  if (!actor || actor.ownerId !== userId) return Response.json({ error: 'Forbidden' }, { status: 403 });

  if (process.env.NODE_ENV !== 'production' && process.env.ENABLE_MOCK_PUBLISH === 'true') {
    await prisma.actor.update({ where: { id: actor.id }, data: { isPublished: true, paidAt: new Date() } });
    return Response.json({ published: true, mode: 'mock' });
  }

  const stripe = getStripe();
  if (!stripe) return Response.json({ error: 'Stripe not configured. Use mock publish in development.' }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    success_url: `${url}/a/${actor.handle}`,
    cancel_url: `${url}/a/${actor.handle}`,
    line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: 100, product_data: { name: `Publish ${actor.handle}` } } }],
    metadata: { actorId: actor.id }
  });
  return Response.json({ checkoutUrl: session.url });
}
