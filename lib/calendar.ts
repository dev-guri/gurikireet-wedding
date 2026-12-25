import { wedding } from './constants';
import { celebrations, directionsUrl, venues, weddingDayProgramme, type Celebration } from './events';

const encoder = new TextEncoder();

function escapeText(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

// RFC 5545 content lines: CRLF, at most 75 UTF-8 octets, and a leading space
// on continuation lines. Never split an accented letter or other code point.
function foldLine(value: string) {
  const lines: string[] = [];
  let line = '';
  let width = 0;
  for (const character of value) {
    const bytes = encoder.encode(character).length;
    if (width + bytes > 75) {
      lines.push(line);
      line = ' ';
      width = 1;
    }
    line += character;
    width += bytes;
  }
  return [...lines, line].join('\r\n');
}

function timestamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function eventLines(event: Celebration, generatedAt: Date) {
  const venue = venues[event.venue];
  const details = event.id === 'wedding'
    ? ['Wedding day programme:', ...weddingDayProgramme.map(moment => `${moment.time}: ${moment.name}${moment.venue ? ` — ${venues[moment.venue].name}, ${venues[moment.venue].address}` : ''}`)]
    : [event.followedBy, event.dressCode && `Dress code: ${event.dressCode.label}`].filter(Boolean);
  const description = [
    event.note,
    ...details,
    'All times are in India Standard Time (UTC+05:30).',
    `Directions: ${directionsUrl(venue)}`,
    wedding.hashtag,
  ].join('\n\n');
  const summary = `${wedding.names} — ${event.id === 'wedding' ? 'Anand Karaj' : event.name}`;

  // End times have not been confirmed; do not invent an end or duration.
  return [
    'BEGIN:VEVENT',
    `UID:gurikireet-${event.id}-${event.date}`,
    `DTSTAMP:${timestamp(generatedAt)}`,
    `DTSTART:${timestamp(new Date(event.startsAt))}`,
    `SUMMARY:${escapeText(summary)}`,
    `LOCATION:${escapeText(`${venue.name}, ${venue.address}`)}`,
    `DESCRIPTION:${escapeText(description)}`,
    'END:VEVENT',
  ];
}

function createCalendar(events: Celebration[], generatedAt: Date) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//GuriKiReet//Wedding Celebrations//EN',
    'CALSCALE:GREGORIAN',
    ...events.flatMap(event => eventLines(event, generatedAt)),
    'END:VCALENDAR',
    '',
  ].map(foldLine).join('\r\n');
}

export function createEventCalendar(event: Celebration, generatedAt = new Date()) {
  return createCalendar([event], generatedAt);
}

export function createCelebrationCalendar(generatedAt = new Date()) {
  return createCalendar(celebrations, generatedAt);
}
