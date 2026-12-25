import { createCelebrationCalendar } from '@/lib/calendar';

export const dynamic = 'force-static';

export function GET() {
  return new Response(createCelebrationCalendar(), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="GuriKiReet-All-Celebrations.ics"',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
