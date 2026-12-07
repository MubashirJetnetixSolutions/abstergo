import { backend } from '../../../../lib/server/vercel-backend';
import { checkOrigin, json, fail, problem } from '../../../../lib/server/review-runtime';
export async function POST(request) {
  try {
    checkOrigin(request);
    const { email, token } = await request.json();
    if (typeof email !== 'string' || typeof token !== 'string' || !/^\d{6,10}$/.test(token))
      throw problem('Enter the code from your email.', 400);
    const response = await backend('/auth/v1/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, token, type: 'email' }),
    });
    const session = await response.json();
    if (!session.access_token) throw problem('Sign-in failed. Request a new code.', 400);
    const result = json({ message: 'Signed in.' });
    result.headers.append(
      'Set-Cookie',
      'abstergo_session=' +
        encodeURIComponent(session.access_token) +
        '; HttpOnly; SameSite=Lax; Path=/; Max-Age=' +
        Math.min(session.expires_in || 3600, 3600) +
        (process.env.NODE_ENV === 'production' ? '; Secure' : ''),
    );
    return result;
  } catch (e) {
    return fail(e);
  }
}
