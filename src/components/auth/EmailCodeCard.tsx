import { useEffect, useState } from 'react';
import { theme } from '../../design/tokens/theme';

/* Email-code sign-in mock (Clarity Dec 22, fix #3).
 * Google first and visibly fastest; the code step always shows how long
 * the code lives and when a new one can be sent; expired, wrong and
 * too-many-tries errors each say what happened and what to do next.
 * No em dashes in user-facing copy. */

const p = theme.light.palette;
const BURNT_ORANGE = '#C75109';

export type EmailCodeState =
  | 'google-first'
  | 'code-sent'
  | 'resend-available'
  | 'expired'
  | 'wrong-code'
  | 'too-many-tries';

export interface EmailCodeCardProps {
  variant?: 'hunt' | 'bounty';
  state?: EmailCodeState;
  /** Seconds until the code expires, for the countdown chip. */
  expiresInSeconds?: number;
  /** Seconds until resend unlocks. 0 means resend is available. */
  resendInSeconds?: number;
  email?: string;
}

const ERRORS: Record<string, string> = {
  expired: 'That code expired. Codes last ten minutes. Send a new code below, then use the newest email.',
  'wrong-code':
    'That code does not match. Check the newest email and try again. Older codes stop working when a new one is sent.',
  'too-many-tries':
    'Too many tries just now. Wait a minute, then send a new code. Google sign-in above still works.',
};

function mmss(total: number) {
  return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
}

function GoogleG() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 20, height: 20, flex: 'none' }}>
      <path fill="#4285F4" d="M23.49 12.27c0-.85-.08-1.66-.21-2.45H12v4.64h6.45c-.28 1.48-1.12 2.73-2.38 3.57v2.97h3.86c2.26-2.08 3.56-5.15 3.56-8.73z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-2.97c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.32c-.24-.72-.38-1.48-.38-2.32s.14-1.6.38-2.32V6.59H1.29C.47 8.18 0 10.02 0 12s.47 3.82 1.29 5.41l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.72c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.98 3.09C6.22 6.83 8.87 4.72 12 4.72z" />
    </svg>
  );
}

export function EmailCodeCard({
  variant = 'hunt',
  state = 'google-first',
  expiresInSeconds = 512,
  resendInSeconds = 42,
  email = 'you@domain.com',
}: EmailCodeCardProps) {
  const [expires, setExpires] = useState(expiresInSeconds);
  const [resend, setResend] = useState(resendInSeconds);
  useEffect(() => {
    const id = setInterval(() => {
      setExpires((n) => Math.max(0, n - 1));
      setResend((n) => Math.max(0, n - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const onCodeStep = state !== 'google-first';
  const error = ERRORS[state];
  const expired = state === 'expired' || expires === 0;

  return (
    <section
      aria-label={onCodeStep ? 'Enter the code' : 'Sign in'}
      style={{
        background: p.surface, color: p.text, border: `1px solid ${p.border}`,
        borderRadius: 16, padding: 24, maxWidth: 440, fontFamily: 'system-ui, sans-serif',
        boxShadow: '0 8px 28px rgba(27,31,26,0.08)',
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.2, color: p.primary, textTransform: 'uppercase' }}>
        {variant === 'hunt' ? 'JobHunter07 Hunt' : 'JobHunter07 Bounty'}
      </div>
      <h2 style={{ margin: '6px 0 4px', fontSize: 24 }}>
        {onCodeStep ? 'Enter the Code' : variant === 'hunt' ? 'Start Free, Build Your Work Profile' : 'Sign In to Bounty'}
      </h2>
      <p style={{ margin: '0 0 18px', color: p.mutedText, fontSize: 14, lineHeight: 1.45 }}>
        {onCodeStep
          ? 'One step left. Type the code from the newest email.'
          : variant === 'hunt'
            ? 'Seekers are free forever. Only your name, one skill, and your pay floors are required.'
            : 'One account works on both sides. No password to remember.'}
      </p>

      <button
        type="button"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11, width: '100%',
          minHeight: 56, background: p.surface, color: p.text, border: `2px solid ${p.primary}`,
          borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: 'pointer',
        }}
      >
        <GoogleG /> Continue with Google
        <span style={{ background: BURNT_ORANGE, color: '#fff', borderRadius: 999, padding: '2px 9px', fontSize: 12, fontWeight: 700 }}>
          Fastest
        </span>
      </button>
      <p style={{ margin: '8px 0 0', textAlign: 'center', color: p.mutedText, fontSize: 13 }}>
        No code to wait for. Identity only at sign-in.
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0', color: p.mutedText, fontSize: 13 }}>
        <span style={{ flex: 1, borderTop: `1px solid ${p.border}` }} /> Or with email
        <span style={{ flex: 1, borderTop: `1px solid ${p.border}` }} />
      </div>

      {!onCodeStep ? (
        <>
          <label style={{ display: 'block', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }} htmlFor="mock-email">
            Email address
          </label>
          <input
            id="mock-email" type="email" placeholder="you@domain.com"
            style={{ width: '100%', boxSizing: 'border-box', minHeight: 52, border: `1px solid ${p.border}`, borderRadius: 10, padding: '0 14px', fontSize: 16 }}
          />
          <button
            type="button"
            style={{ width: '100%', minHeight: 56, marginTop: 14, border: 0, borderRadius: 10, background: p.primary, color: '#fff', fontSize: 16.5, fontWeight: 700, cursor: 'pointer' }}
          >
            Email Me a Code
          </button>
          <p style={{ margin: '10px 0 0', color: p.mutedText, fontSize: 13 }}>
            The code lasts ten minutes. This screen shows the countdown while you wait.
          </p>
        </>
      ) : (
        <>
          <p role="status" style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.45 }}>
            We sent a sign-in code to <b>{email}</b>.
          </p>
          <div
            aria-live="polite"
            style={{
              display: 'inline-flex', gap: 8, alignItems: 'center', borderRadius: 999, padding: '5px 12px',
              fontSize: 13, fontWeight: 700,
              background: expired ? '#FDECEC' : '#EEF4EE', color: expired ? '#9B2226' : p.primaryHover,
            }}
          >
            {expired ? 'Code expired. Send a new one below.' : `Code expires in ${mmss(expires)}`}
          </div>
          <div style={{ display: 'flex', gap: 8, margin: '16px 0' }} aria-label="Sign-in code">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i} aria-hidden="true"
                style={{
                  width: 40, height: 52, display: 'grid', placeItems: 'center', borderRadius: 10, fontSize: 20, fontWeight: 700,
                  border: `2px solid ${i === 0 ? p.primary : p.border}`, background: p.surface,
                }}
              />
            ))}
          </div>
          {error ? (
            <div role="alert" style={{ fontSize: 14, lineHeight: 1.45, color: '#9B2226', background: '#FDECEC', borderRadius: 10, padding: '10px 12px', marginBottom: 14 }}>
              {error}
            </div>
          ) : null}
          <button
            type="button" disabled={expired}
            style={{ width: '100%', minHeight: 56, border: 0, borderRadius: 10, background: expired ? p.mutedText : p.primary, color: '#fff', fontSize: 16.5, fontWeight: 700, cursor: expired ? 'default' : 'pointer' }}
          >
            Verify and Continue
          </button>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
            <button
              type="button" disabled={resend > 0}
              style={{ border: 0, background: 'none', padding: 0, fontSize: 14, fontWeight: 700, color: resend > 0 ? p.mutedText : BURNT_ORANGE, textDecoration: 'underline', textUnderlineOffset: 2, cursor: resend > 0 ? 'default' : 'pointer' }}
            >
              {resend > 0 ? `Resend code in ${mmss(resend)}` : 'Resend code'}
            </button>
            <button type="button" style={{ border: 0, background: 'none', padding: 0, fontSize: 14, fontWeight: 600, color: p.primaryHover, textDecoration: 'underline', textUnderlineOffset: 2, cursor: 'pointer' }}>
              Use a different address
            </button>
          </div>
          {resend > 0 ? (
            <p style={{ margin: '8px 0 0', color: p.mutedText, fontSize: 13 }}>
              One code at a time. Sending a new code stops the older ones from working.
            </p>
          ) : null}
        </>
      )}
    </section>
  );
}
