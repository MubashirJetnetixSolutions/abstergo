'use client';
import { useState } from 'react';
export default function SignIn() {
  const [email, setEmail] = useState(''),
    [token, setToken] = useState(''),
    [sent, setSent] = useState(false),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState('');
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const response = await fetch('/api/auth/' + (sent ? 'verify-code' : 'send-code'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      if (sent) {
        const dest = new URLSearchParams(location.search).get('returnTo') || '/loomic';
        location.assign(dest.startsWith('/') && !dest.startsWith('//') ? dest : '/loomic');
      } else {
        setSent(true);
        setMessage(data.message);
      }
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#f5f5f5',
        color: '#111',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
      }}
    >
      <form
        onSubmit={submit}
        style={{
          width: 'min(100%,460px)',
          padding: 40,
          background: 'white',
          borderRadius: 24,
          display: 'grid',
          gap: 20,
        }}
      >
        <a href="/loomic">← Back to Loomic</a>
        <small>YOUR EXPERIENCE. YOUR ACCOUNT.</small>
        <h1 style={{ fontSize: 40, lineHeight: 1.1 }}>Share your story.</h1>
        <p>Sign in securely with an email code to write or edit your review.</p>
        <label>
          Email
          <input
            required
            type="email"
            autoComplete="email"
            value={email}
            disabled={sent}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              display: 'block',
              width: '100%',
              padding: 14,
              border: '1px solid #bbb',
              borderRadius: 8,
            }}
          />
        </label>
        {sent && (
          <label>
            Email code
            <input
              required
              inputMode="numeric"
              autoComplete="one-time-code"
              value={token}
              onChange={(e) => setToken(e.target.value.trim())}
              style={{
                display: 'block',
                width: '100%',
                padding: 14,
                border: '1px solid #bbb',
                borderRadius: 8,
              }}
            />
          </label>
        )}
        <button
          disabled={busy}
          style={{ background: '#111', color: '#fff', padding: 16, borderRadius: 30 }}
        >
          {busy ? 'Please wait…' : sent ? 'Sign in' : 'Email me a code'}
        </button>
        {sent && (
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setToken('');
            }}
          >
            Use another email / request a new code
          </button>
        )}
        <p role="status">{message}</p>
      </form>
    </main>
  );
}
