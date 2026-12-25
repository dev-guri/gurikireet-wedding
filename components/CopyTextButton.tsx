'use client';

import { useEffect, useState } from 'react';
import { copyGuestText } from '@/lib/guest-actions';

export default function CopyTextButton({ text, label, manualLabel }: { text: string; label: string; manualLabel: string }) {
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (status !== 'copied') return;
    const timer = setTimeout(() => setStatus('ready'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    setBusy(true);
    setStatus(await copyGuestText(text) ? 'copied' : 'manual');
    setBusy(false);
  }

  return <div className="copy-text-control">
    <button type="button" className="guest-action-button" onClick={copy} disabled={busy} aria-label={status === 'copied' ? `${label}: copied` : label}>
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 8h12v12H8zM16 8V4H4v12h4" /></svg>
      {status === 'copied' ? 'Copied ✓' : label}
    </button>
    <span className="sr-only" role="status">{status === 'copied' ? `${label}: copied to clipboard.` : status === 'manual' ? 'Automatic copy is unavailable. Select the text below to copy it.' : ''}</span>
    {status === 'manual' && <label className="guest-manual-copy">{manualLabel}<input type="text" readOnly value={text} onFocus={event => event.currentTarget.select()} /></label>}
  </div>;
}
