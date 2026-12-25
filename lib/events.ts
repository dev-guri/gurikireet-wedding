// Confirmed from the wedding invitation. Keep guest-facing details together.
// Contact numbers and the bride's home address are intentionally not published.
export type Venue = {
  name: string;
  address: string;
  area: string;
};

export const venues = {
  engagement: {
    name: 'Starland Banquets',
    address: 'A-98, Mayapuri Industrial Area, Phase II, Mayapuri, New Delhi - 110064',
    area: 'Mayapuri, New Delhi',
  },
  residence: {
    name: 'Our residence',
    address: '3163, 3rd Floor, J-Block, Sainik Colony, Sector 49, Faridabad, Haryana - 121001',
    area: 'Sainik Colony, Sector 49, Faridabad',
  },
  anandKaraj: {
    name: 'Gurudwara Shri Singh Sabha',
    address: 'A-36, Block A, Indira Colony, Kirti Nagar, New Delhi - 110015',
    area: 'Kirti Nagar, New Delhi',
  },
  lunch: {
    name: 'Majestic Crown Banquet',
    address: '24, Najafgarh Road, Block C, Najafgarh Road Industrial Area, New Delhi, Delhi - 110015',
    area: 'Najafgarh Road, New Delhi',
  },
} satisfies Record<string, Venue>;

export type VenueId = keyof typeof venues;
export type Celebration = {
  id: string;
  name: string;
  shortName: string;
  date: string;
  startsAt: string;
  time: string;
  venue: VenueId;
  motif: 'western' | 'haldi' | 'jaggo' | 'mehndi' | 'wedding';
  note: string;
  followedBy?: string;
  dressCode?: { id: string; label: string };
};

export const celebrations: Celebration[] = [
  {
    id: 'engagement', name: 'The Engagement Soirée', shortName: 'Engagement',
    date: '2027-01-28', startsAt: '2027-01-28T19:30:00+05:30', time: '7:30 pm onwards',
    venue: 'engagement', motif: 'western', note: 'A little sparkle. A beautiful beginning.',
    followedBy: 'Followed by dinner',
    dressCode: { id: 'western', label: 'Western glam · Any color' },
  },
  {
    id: 'haldi', name: 'Sunlit Haldi', shortName: 'Haldi',
    date: '2027-01-29', startsAt: '2027-01-29T11:00:00+05:30', time: '11:00 am',
    venue: 'residence', motif: 'haldi', note: 'A little sunshine, a whole lot of smiles.',
    followedBy: 'Followed by lunch',
    dressCode: { id: 'haldi', label: 'Shades of blue' },
  },
  {
    id: 'jaggo', name: 'Jaggo Night', shortName: 'Jaggo',
    date: '2027-01-29', startsAt: '2027-01-29T20:00:00+05:30', time: '8:00 pm',
    venue: 'residence', motif: 'jaggo', note: 'Bring your dancing feet. We’ll bring the dhol.',
    followedBy: 'Followed by dinner',
    dressCode: { id: 'jaggo', label: 'Punjabi outfits · Any color' },
  },
  {
    id: 'mehndi', name: 'The Mehndi Soirée', shortName: 'Mehndi',
    date: '2027-01-30', startsAt: '2027-01-30T12:00:00+05:30', time: '12:00 pm onwards',
    venue: 'residence', motif: 'mehndi', note: 'Love in every little detail.',
    dressCode: { id: 'mehndi', label: 'Shades of orange' },
  },
  {
    id: 'wedding', name: 'The Wedding Day', shortName: 'Wedding',
    // The guest-facing start belongs to the ceremony venue. Earlier family
    // preparations stay in weddingDayProgramme, without moving the ceremony.
    date: '2027-01-31', startsAt: '2027-01-31T11:00:00+05:30', time: 'Anand Karaj · 11:00 am',
    venue: 'anandKaraj', motif: 'wedding', note: 'With our families’ blessings, our forever begins.',
    followedBy: 'Lunch at Majestic Crown Banquet after the Anand Karaj',
  },
];

export const weddingDayProgramme: {
  name: string;
  time: string;
  startsAt?: string;
  venue?: VenueId;
}[] = [
  { name: 'Sehra Bandi', time: '7:00 am', startsAt: '2027-01-31T07:00:00+05:30' },
  { name: 'Departure of Baraat', time: '8:00 am', startsAt: '2027-01-31T08:00:00+05:30' },
  { name: 'Anand Karaj', time: '11:00 am', startsAt: '2027-01-31T11:00:00+05:30', venue: 'anandKaraj' },
  { name: 'Lunch', time: 'After the Anand Karaj', venue: 'lunch' },
];

const dayFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric',
});
const weekdayFormatter = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long' });
const shortDateFormatter = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short' });

export function formatEventDate(date: string) {
  return dayFormatter.format(new Date(`${date}T00:00:00+05:30`));
}

export function eventWeekday(date: string) {
  return weekdayFormatter.format(new Date(`${date}T00:00:00+05:30`));
}

export function shortEventDate(date: string) {
  return shortDateFormatter.format(new Date(`${date}T00:00:00+05:30`));
}

export function directionsUrl(venue: Venue) {
  const destination = venue === venues.residence ? venue.address : `${venue.name}, ${venue.address}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
