import { useState } from 'react';
import { theme } from '../../design/tokens/theme';

/* Email + password sign-in mock (Brian Dec 22, 2026: replace the code,
 * keep Google; every code send burns a Resend credit). Google first and
 * marked Fastest. Sign In / Create Account toggle; confirm password on
 * create; show/hide toggle; forgot-password by recovery code. */

const p = theme.light.palette;
const BURNT_ORANGE = '#C75109';

export type EmailPasswordState = 'sign-in' | 'create' | 'confirm-email' | 'forgot' | 'reset-code' | 'wrong-password';

export interface EmailPasswordCardProps {
  variant?: 'hunt' | 'bounty';
  state?: EmailPasswordState;
  email?: string;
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

const input = { width: '100%', padding: '12px 14px', borderRadius: 10, border: `1px solid ${p.border}`, fontSize: 16, boxSizing: 'border-box' as const };
const label = { display: 'block', fontWeight: 600, margin: '14px 0 6px' };

export function EmailPasswordCard({ variant = 'bounty', state = 'sign-in', email = 'you@domain.com' }: EmailPasswordCardProps) {
  const [show, setShow] = useState(false);
  const create = state === 'create';
  return (
    <section aria-label="Sign in" style={{ background: p.surface, color: p.text, border: `1px solid ${p.border}`, borderRadius: 16, padding: 24, maxWidth: 440, fontFamily: 'system-ui, sans-serif' }}>
      <h2 style={{ margin: '0 0 6px' }}>{state === 'forgot' || state === 'reset-code' ? 'Reset Your Password' : create ? 'Create Your Account' : 'Welcome Back'}</h2>
      <p style={{ marginTop: 0, color: p.mutedText }}>
        {state === 'confirm-email'
          ? `Confirm your email to finish. We sent one confirmation email to ${email}. Then sign in with your password.`
          : 'One account reaches Hunt, Bounty, and the rest of JobHunter07.'}
      </p>
      {state === 'wrong-password' ? (
        <div role="alert" style={{ background: '#FDECEC', border: '1px solid #E5A3A3', borderRadius: 10, padding: 12 }}>
          <strong>That did not work.</strong> Email or password does not match. Check both and try again, or reset your password below.
        </div>
      ) : null}
      {state !== 'confirm-email' && state !== 'forgot' && state !== 'reset-code' ? (
        <>
          <button type="button" style={{ display: 'flex', gap: 10, alignItems: 'center', width: '100%', padding: 12, borderRadius: 10, border: `1px solid ${p.border}`, background: '#fff', fontWeight: 600 }}>
            <GoogleG /> Continue With Google
            <span style={{ marginLeft: 'auto', color: BURNT_ORANGE, fontSize: 12, fontWeight: 700 }}>FASTEST</span>
          </button>
          <div style={{ textAlign: 'center', margin: '14px 0 2px', color: p.mutedText }}>Or With Email And Password</div>
          <div role="tablist" aria-label="Sign in or create account" style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <button type="button" role="tab" aria-selected={!create} style={{ flex: 1, padding: 10, borderRadius: 10, fontWeight: 700, border: `1px solid ${p.border}`, background: create ? '#fff' : p.surface }}>Sign In</button>
            <button type="button" role="tab" aria-selected={create} style={{ flex: 1, padding: 10, borderRadius: 10, fontWeight: 700, border: `1px solid ${p.border}`, background: create ? p.surface : '#fff' }}>Create Account</button>
          </div>
        </>
      ) : null}
      {state !== 'confirm-email' ? (
        <form>
          <label style={label} htmlFor="ep-email">Email Address</label>
          <input id="ep-email" style={input} type="email" autoComplete="email" placeholder="you@yourcompany.com" />
          {state === 'reset-code' ? (
            <>
              <label style={label} htmlFor="ep-code">Recovery Code From The Email</label>
              <input id="ep-code" style={input} inputMode="numeric" autoComplete="one-time-code" />
            </>
          ) : null}
          {state !== 'forgot' ? (
            <>
              <label style={label} htmlFor="ep-password">{state === 'reset-code' ? 'New Password' : 'Password'}</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input id="ep-password" style={input} type={show ? 'text' : 'password'} autoComplete={create ? 'new-password' : 'current-password'} />
                <button type="button" onClick={() => setShow(!show)} style={{ padding: '0 14px', borderRadius: 10, border: `1px solid ${p.border}`, background: '#fff', fontWeight: 600 }}>{show ? 'Hide' : 'Show'}</button>
              </div>
              {create || state === 'reset-code' ? <p style={{ fontSize: 13 }}>At least 8 characters. A short phrase you remember beats a short password.</p> : null}
            </>
          ) : null}
          {create ? (
            <>
              <label style={label} htmlFor="ep-confirm">Confirm Password</label>
              <input id="ep-confirm" style={input} type={show ? 'text' : 'password'} autoComplete="new-password" />
            </>
          ) : null}
          <button type="submit" style={{ width: '100%', marginTop: 18, padding: 13, borderRadius: 10, border: 'none', background: BURNT_ORANGE, color: '#fff', fontWeight: 700, fontSize: 16 }}>
            {state === 'forgot' ? 'Email Me A Recovery Code' : state === 'reset-code' ? 'Set New Password' : create ? (variant === 'bounty' ? 'Create Account And Start Free Week' : 'Create Account') : 'Sign In'}
          </button>
        </form>
      ) : null}
      {state === 'sign-in' || state === 'wrong-password' ? (
        <p style={{ fontSize: 14 }}>Forgot your password, or used a sign-in code before? <a href="#forgot">Reset it here</a> and set a password.</p>
      ) : null}
    </section>
  );
}
