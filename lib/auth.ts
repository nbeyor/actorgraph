import { auth } from '@clerk/nextjs/server';

export async function getUserId() {
  try {
    const a = await auth();
    if (a?.userId) return a.userId;
  } catch {}
  if (process.env.NODE_ENV !== 'production') return process.env.DEV_USER_ID || 'dev-user';
  return null;
}
