import { createEventCalendar } from '@/lib/calendar';
import { celebrations } from '@/lib/events';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return celebrations.map(event => ({ eventId: event.id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await params;
  const event = celebrations.find(item => item.id === eventId);
  if (!event) return new Response('Event not found', { status: 404 });

  return new Response(createEventCalendar(event), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="GuriKiReet-${event.id}.ics"`,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
