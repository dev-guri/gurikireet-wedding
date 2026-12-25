'use client';

export default function PrintScheduleButton() {
  return <button type="button" className="guest-action-button" onClick={() => window.print()}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7zM16 11h1" /></svg>
    Print schedule
  </button>;
}
