'use client';

import { useState } from 'react';
import { wedding } from '@/lib/constants';
import { shareGuestLink } from '@/lib/guest-actions';

export default function ShareWedding() {
  const [status, setStatus] = useState<'ready' | 'shared' | 'cancelled' | 'copied' | 'manual'>('ready');
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);

  async function share() {
    setBusy(true);
    setStatus('ready');
    // Use the deployed site's home URL, without private queries or route hashes.
    const homeUrl = new URL('/', window.location.origin).href;
    setUrl(homeUrl);
    setStatus(await shareGuestLink({
      title: `${wedding.names} | Our Wedding`,
      text: `Celebrate with us on 31 January 2027. All the dates, venues and little details. ${wedding.hashtag}`,
      url: homeUrl,
    }));
    setBusy(false);
  }

  return <div className="wedding-share-control">
    <button type="button" className="guest-action-button" onClick={share} disabled={busy}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3m-4 4 4-4 4 4M6 11H4v10h16V11h-2" /></svg>
      Share our wedding
    </button>
    <span className={status === 'copied' ? 'guest-action-feedback' : 'sr-only'} role="status">{status === 'copied' ? 'Wedding link copied ✓' : status === 'manual' ? 'Select the wedding link below to copy and share it.' : ''}</span>
    {status === 'manual' && <label className="guest-manual-copy">Select the link to share<input type="url" readOnly value={url} onFocus={event => event.currentTarget.select()} /></label>}
  </div>;
}
