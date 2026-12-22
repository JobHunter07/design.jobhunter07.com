import { useState } from 'react';
import { theme } from '../../design/tokens/theme';

/* Availability strip mock (Clarity Dec 22, fix #4).
 * The not-set state is one big tap target that opens the setting flow
 * inline: pick a status, done. No dead click, no trip to the profile
 * to find the control. No em dashes in user-facing copy. */

const p = theme.light.palette;
const BURNT_ORANGE = '#C75109';
const OPTIONS = ['Available now', 'Available in 2 weeks', 'Available in a month', 'Just looking'];

export interface AvailabilityAffordanceProps {
  state?: 'not-set' | 'choosing' | 'set' | 'paused';
  status?: string;
}

export function AvailabilityAffordance({ state = 'not-set', status = 'Available now' }: AvailabilityAffordanceProps) {
  const [choosing, setChoosing] = useState(state === 'choosing');
  const [picked, setPicked] = useState<string | null>(state === 'set' ? status : null);

  const label = picked
    ? 'Open, checked in today'
    : state === 'paused'
      ? 'Window closed 2 days ago'
      : 'Availability not set';
  const text = picked
    ? `${picked}. Closes Jan 5. A check-in now keeps your board live for 14 days.`
    : state === 'paused'
      ? 'You are paused, never penalised. One tap puts you back on the board.'
      : 'Matching is paused until you set this. Tap here and pick one. It takes five seconds.';

  return (
    <section
      aria-label="Availability"
      style={{
        background: p.surface, color: p.text, border: `1px solid ${picked ? p.border : BURNT_ORANGE}`,
        borderRadius: 16, padding: 20, maxWidth: 720, fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => setChoosing((v) => !v)}
          aria-expanded={choosing}
          style={{ border: 0, background: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', color: p.text, font: 'inherit' }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.2, color: p.primary, textTransform: 'uppercase' }}>
            Availability
          </div>
          <b style={{ fontSize: 17 }}>{label}</b>
          <div style={{ fontSize: 14, color: p.mutedText, marginTop: 2 }}>{text}</div>
        </button>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {picked ? null : (
            <span style={{ background: '#F1EDE1', color: p.mutedText, borderRadius: 999, padding: '4px 10px', fontSize: 13, fontWeight: 600 }}>
              Paused from matching
            </span>
          )}
          <button
            type="button"
            onClick={() => (picked || state === 'paused' ? setPicked(status) : setChoosing((v) => !v))}
            style={{
              minHeight: 44, border: 0, borderRadius: 10, padding: '0 16px', cursor: 'pointer',
              background: picked ? p.primary : BURNT_ORANGE, color: '#fff', fontSize: 15, fontWeight: 700,
            }}
          >
            {picked || state === 'paused' ? "I'm still hunting" : 'Set Availability'}
          </button>
        </div>
      </div>

      {choosing && !picked ? (
        <div style={{ marginTop: 16 }}>
          <b style={{ fontSize: 15 }}>When can you start?</b>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            {OPTIONS.map((option) => (
              <button
                key={option} type="button" onClick={() => { setPicked(option); setChoosing(false); }}
                style={{
                  minHeight: 48, borderRadius: 999, padding: '0 18px', cursor: 'pointer', fontSize: 15, fontWeight: 600,
                  border: `2px solid ${p.primary}`, background: p.surface, color: p.primaryHover,
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <p style={{ margin: '10px 0 0', color: p.mutedText, fontSize: 13 }}>
            One tap sets it and checks you in. You can change it any time on your Work Profile.
          </p>
        </div>
      ) : null}
    </section>
  );
}
