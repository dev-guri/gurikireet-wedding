import type { Celebration } from '@/lib/events';

export default function CalendarLink({ event }: { event?: Celebration }) {
  return <a className="calendar-link" href={event ? `/events/${event.id}/calendar.ics` : '/events/schedule.ics'} download={event ? `GuriKiReet-${event.id}.ics` : 'GuriKiReet-All-Celebrations.ics'} aria-label={event ? `Add ${event.id === 'wedding' ? 'the Anand Karaj' : event.name} to your calendar` : 'Save all five celebrations to your calendar'}>
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 5h14v15H5zM5 10h14M9 3v4m6-4v4M12 13v5m-2.5-2.5h5" /></svg>
    {event ? 'Add to Calendar' : 'Save all 5 dates'}
  </a>;
}
