import type { Metadata } from 'next';
import Link from 'next/link';
import CelebrationHeading from '@/components/CelebrationHeading';
import CalendarLink from '@/components/CalendarLink';
import PrintScheduleButton from '@/components/PrintScheduleButton';
import DoodleHeart from '@/components/DoodleHeart';
import WeddingMotif from '@/components/home/WeddingMotif';
import { wedding } from '@/lib/constants';
import { celebrations, directionsUrl, eventWeekday, formatEventDate, venues, weddingDayProgramme } from '@/lib/events';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Four days of celebration, 28–31 January 2027. Engagement, Haldi, Jaggo, Mehndi and the wedding of Gurinder & Gurpreet. Find timings, venues and directions.',
};

const dates = [...new Set(celebrations.map(event => event.date))];

export default function EventsPage() {
  return <div className="celebration-page events-page">
    <CelebrationHeading kicker="28–31 JANUARY 2027" title="The celebrations" intro="Four days. Our favourite people. A lifetime of memories." />
    <p className="print-event-detail print-couple-name">{wedding.names} · {wedding.hashtag}</p>
    <nav className="celebration-jump-nav hero-enter" aria-label="Jump to a celebration">
      {celebrations.map(event => <a href={`#${event.id}`} key={event.id}>{event.shortName}<span aria-hidden="true">↘</span></a>)}
    </nav>
    <div className="celebration-tools"><CalendarLink /><PrintScheduleButton /><span>Keep the dates & places close.</span></div>

    <div className="celebration-days">
      {dates.map(date => <section className="celebration-day" key={date} aria-labelledby={`day-${date}`}>
        <div className="celebration-date-heading">
          <span className="celebration-date-number" aria-hidden="true">{date.slice(-2)}</span>
          <h2 id={`day-${date}`}><time dateTime={date}>{formatEventDate(date)}</time><span>{eventWeekday(date)}</span></h2>
        </div>
        <div className="celebration-day-cards">
          {celebrations.filter(event => event.date === date).map(event => {
            const venue = venues[event.venue];
            return <article className={`celebration-card celebration-card-${event.id}`} id={event.id} key={event.id} aria-labelledby={`${event.id}-title`} data-reveal>
              <div className="celebration-card-heading">
                <WeddingMotif kind={event.motif} />
                <div><h3 id={`${event.id}-title`}>{event.name}</h3><time className="celebration-time" dateTime={event.startsAt}>{event.time}</time></div>
              </div>
              <p className="celebration-card-note">{event.note}</p>
              {event.id === 'wedding' ? <>
                <ol className="wedding-day-programme" aria-label="Wedding day programme">
                  {weddingDayProgramme.map(moment => <li key={moment.name}>
                    {moment.startsAt ? <time dateTime={moment.startsAt}>{moment.time}</time> : <span className="programme-after">{moment.time}</span>}
                    <div><h4>{moment.name}</h4>{moment.venue && <><Link href={`/location#${moment.venue}`}>{venues[moment.venue].name}<span aria-hidden="true"> ↗</span></Link><p className="print-event-detail">{venues[moment.venue].address}</p></>}</div>
                  </li>)}
                </ol>
                <div className="celebration-card-links"><Link className="celebration-text-link" href="/location">Wedding venues & directions <span aria-hidden="true">↗</span></Link><CalendarLink event={event} /></div>
              </> : <>
                <div className="celebration-place"><Link href={`/location#${event.venue}`}>{venue.name}<span aria-hidden="true"> ↗</span></Link><span>{venue.area}</span></div>
                <p className="print-event-detail">{venue.address}</p>
                {event.dressCode && <p className="print-event-detail">Dress code: {event.dressCode.label}</p>}
                {event.followedBy && <p className="celebration-meal">{event.followedBy}</p>}
                <div className="celebration-card-links">
                  <a className="celebration-text-link" href={directionsUrl(venue)} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span><span className="sr-only"> to {venue.name} (opens Google Maps in a new tab)</span></a>
                  <CalendarLink event={event} />
                  {event.dressCode && <Link className="celebration-outfit-link" href={`/dress-code#${event.dressCode.id}`}>{event.dressCode.label}<span aria-hidden="true"> ↗</span></Link>}
                </div>
              </>}
            </article>;
          })}
        </div>
      </section>)}
    </div>
    <section className="celebration-closing" data-reveal><DoodleHeart /><h2>Save us a little dance.</h2><p>We can’t wait to celebrate with you.</p><Link className="button" href="/rsvp">Let us know you’re coming <span aria-hidden="true">↗</span></Link></section>
  </div>;
}
