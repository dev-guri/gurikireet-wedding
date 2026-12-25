import { directionsUrl, type Venue } from '@/lib/events';
import CopyTextButton from './CopyTextButton';

export default function VenueCard({ id, label, when, venue, note }: {
  id: string;
  label: string;
  when: string;
  venue: Venue;
  note?: string;
}) {
  return <article className="venue-card" id={id} data-reveal aria-labelledby={`${id}-title`}>
    <span className="venue-card-label">{label}</span>
    <h2 id={`${id}-title`}>{venue.name}</h2>
    <p className="venue-card-when">{when}</p>
    <address>{venue.address}</address>
    {note && <p className="venue-card-note">{note}</p>}
    <div className="venue-card-actions"><a className="celebration-text-link" href={directionsUrl(venue)} target="_blank" rel="noopener noreferrer">
      Get directions <span aria-hidden="true">↗</span>
      <span className="sr-only"> to {venue.name} (opens Google Maps in a new tab)</span>
    </a><CopyTextButton text={`${venue.name}, ${venue.address}`} label="Copy address" manualLabel={`Select the address for ${venue.name}`} /></div>
  </article>;
}
