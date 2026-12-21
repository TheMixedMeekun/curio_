import { createNeonAuth } from "@neon/auth/next/server";

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
});

export async function requireUser(_req?: Request) {
  const { data } = await auth.getSession({ query: {} });
  return data?.user?.id ?? null;
}