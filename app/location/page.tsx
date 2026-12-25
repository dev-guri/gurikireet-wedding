import type { Metadata } from 'next';
import Link from 'next/link';
import CelebrationHeading from '@/components/CelebrationHeading';
import VenueCard from '@/components/VenueCard';
import { venues } from '@/lib/events';

export const metadata: Metadata = {
  title: 'Venues & Directions',
  description: 'Find the venues and directions for Gurinder & Gurpreet’s wedding celebrations, 28–31 January 2027, in New Delhi and Faridabad.',
};

export default function LocationPage() {
  return <div className="celebration-page location-page">
    <CelebrationHeading kicker="ALL THE PLACES WE’LL MAKE MEMORIES" title="Meet us here" intro="From the first celebration to the big day. Here’s where to find us." />

    <section className="location-section" aria-labelledby="wedding-venues-title">
      <div className="celebration-section-heading"><span className="celebration-kicker">SUNDAY, 31 JANUARY 2027</span><h2 id="wedding-venues-title">Our wedding day</h2><p>Join us for the Anand Karaj, followed by lunch at a separate venue.</p></div>
      <div className="venue-grid">
        <VenueCard id="anandKaraj" label="01 · ANAND KARAJ" when="31 January 2027 · 11:00 am" venue={venues.anandKaraj} />
        <VenueCard id="lunch" label="02 · LUNCH" when="31 January 2027 · After the Anand Karaj" venue={venues.lunch} note="Valet parking will be available here." />
      </div>
    </section>

    <section className="location-section" aria-labelledby="other-venues-title">
      <div className="celebration-section-heading"><span className="celebration-kicker">LET THE FESTIVITIES BEGIN</span><h2 id="other-venues-title">Before the big day</h2></div>
      <div className="venue-grid">
        <VenueCard id="engagement" label="THE ENGAGEMENT SOIRÉE" when="28 January 2027 · 7:30 pm onwards" venue={venues.engagement} note="Followed by dinner." />
        <VenueCard id="residence" label="HALDI · JAGGO · MEHNDI" when="29–30 January 2027" venue={venues.residence} />
      </div>
    </section>

    <div className="location-help-note"><p>A little help with the plan?</p><Link className="celebration-text-link" href="/events">See the full celebration schedule <span aria-hidden="true">↗</span></Link><Link className="celebration-text-link" href="/faqs">Guest FAQs <span aria-hidden="true">↗</span></Link></div>
  </div>;
}
