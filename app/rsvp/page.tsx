import type { Metadata } from 'next';
import Link from 'next/link';
import CelebrationHeading from '@/components/CelebrationHeading';
import Hashtag from '@/components/Hashtag';
import WeddingMotif from '@/components/home/WeddingMotif';

export const metadata: Metadata = {
  title: 'RSVP',
  description: 'Celebrating with us? Let our family know by WhatsApp or a call. We can’t wait to see you.',
};

export default function RsvpPage() {
  return <div className="celebration-page rsvp-page">
    <CelebrationHeading kicker="OUR FAVOURITE PEOPLE, ALL TOGETHER" title="Will you join us?" intro="The celebrations will be even lovelier with you there." />
    <section className="rsvp-note hero-enter" aria-labelledby="rsvp-note-title">
      <WeddingMotif kind="western" />
      <h2 id="rsvp-note-title">A little call. A little hello.</h2>
      <p>Please confirm your attendance with our family by <strong>WhatsApp or a call</strong>.</p>
      <p>You’ll find the family’s contact details on your invitation.</p>
      <span className="rsvp-signature">With love, our families</span>
      <Hashtag />
    </section>
    <div className="rsvp-links"><Link className="button" href="/events">Plan your celebrations <span aria-hidden="true">↗</span></Link><Link className="celebration-text-link" href="/location">Venues & directions <span aria-hidden="true">↗</span></Link></div>
  </div>;
}
