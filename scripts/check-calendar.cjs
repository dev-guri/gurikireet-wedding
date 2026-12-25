const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const modules = new Map();
function load(file) {
  const resolved = path.resolve(file);
  if (modules.has(resolved)) return modules.get(resolved).exports;
  const module = { exports: {} };
  modules.set(resolved, module);
  const code = ts.transpileModule(fs.readFileSync(resolved, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  vm.runInNewContext(code, {
    module, exports: module.exports, TextEncoder, Response,
    require(specifier) {
      const target = specifier.startsWith('@/')
        ? path.resolve(specifier.slice(2))
        : path.resolve(path.dirname(resolved), specifier);
      return load(target + '.ts');
    },
  }, { filename: resolved });
  return module.exports;
}

const { celebrations } = load('lib/events.ts');
const { createEventCalendar, createCelebrationCalendar } = load('lib/calendar.ts');
const route = load('app/events/[eventId]/calendar.ics/route.ts');
const allDatesRoute = load('app/events/schedule.ics/route.ts');
const generatedAt = new Date('2026-12-25T09:00:00Z');
const expectedUtc = {
  engagement: '20270128T140000Z',
  haldi: '20270129T053000Z',
  jaggo: '20270129T143000Z',
  mehndi: '20270130T063000Z',
  wedding: '20270131T053000Z',
};

function unpack(calendar, expectedEventCount = 1) {
  assert.ok(calendar.endsWith('\r\n'), 'Calendar has a terminating CRLF');
  assert.ok(!/(?<!\r)\n/.test(calendar), 'All physical lines use CRLF');
  for (const line of calendar.split('\r\n')) {
    assert.ok(Buffer.byteLength(line, 'utf8') <= 75, 'Physical lines fit 75 UTF-8 octets');
    assert.ok(!line.includes('\uFFFD'), 'Unicode characters survive folding');
  }
  const lines = calendar.replace(/\r\n[ \t]/g, '').split('\r\n');
  assert.equal(lines.filter(line => line === 'BEGIN:VEVENT').length, expectedEventCount);
  assert.equal(lines.filter(line => line === 'BEGIN:VCALENDAR').length, 1);
  assert.equal(lines[0], 'BEGIN:VCALENDAR');
  assert.equal(lines.at(-2), 'END:VCALENDAR');
  return Object.fromEntries(lines.filter(line => line.includes(':')).map(line => {
    const colon = line.indexOf(':');
    return [line.slice(0, colon), line.slice(colon + 1)];
  }));
}

(async () => {
  const uids = new Set();
  for (const event of celebrations) {
    const calendar = createEventCalendar(event, generatedAt);
    const values = unpack(calendar);
    assert.equal(values.DTSTART, expectedUtc[event.id], 'Import must preserve the confirmed India start time');
    assert.equal(values.DTSTAMP, '20261225T090000Z');
    assert.equal(values.VERSION, '2.0');
    assert.ok(values.SUMMARY.includes('Gurinder & Gurpreet'));
    assert.ok(values.LOCATION.includes('\\,'), 'Venue commas are escaped as TEXT');
    assert.ok(values.DESCRIPTION.includes('#GuriKiReet'));
    assert.ok(!values.DTEND && !values.DURATION, 'Do not invent unconfirmed end times');
    assert.ok(!uids.has(values.UID));
    uids.add(values.UID);
    assert.equal(unpack(createEventCalendar(event, new Date('2026-12-26T09:00:00Z'))).UID, values.UID, 'The event identity is stable between downloads');
    assert.ok(!/(?:tel:|wa\.me\/|(?<!\d)\d{10}(?!\d))/.test(calendar), 'Calendar downloads must not publish contact numbers');

    const response = await route.GET(new Request(`https://example.test/events/${event.id}/calendar.ics`), { params: Promise.resolve({ eventId: event.id }) });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'text/calendar; charset=utf-8');
    assert.equal(response.headers.get('content-disposition'), `attachment; filename="GuriKiReet-${event.id}.ics"`);
    assert.equal(unpack(await response.text()).DTSTART, expectedUtc[event.id]);
  }

  const wedding = unpack(createEventCalendar(celebrations.find(event => event.id === 'wedding'), generatedAt));
  assert.ok(wedding.SUMMARY.endsWith('Anand Karaj'));
  assert.ok(wedding.LOCATION.startsWith('Gurudwara Shri Singh Sabha'));
  for (const text of ['7:00 am: Sehra Bandi', '8:00 am: Departure of Baraat', '11:00 am: Anand Karaj', 'Majestic Crown Banquet']) {
    assert.ok(wedding.DESCRIPTION.includes(text), 'The wedding entry retains the morning and lunch programme');
  }

  const collection = createCelebrationCalendar(generatedAt);
  unpack(collection, 5);
  const entries = [...collection.matchAll(/BEGIN:VEVENT\r\n[\s\S]*?END:VEVENT/g)];
  const collectionUids = new Set();
  entries.forEach((entry, index) => {
    const values = unpack(`BEGIN:VCALENDAR\r\nVERSION:2.0\r\n${entry[0]}\r\nEND:VCALENDAR\r\n`);
    const event = celebrations[index];
    assert.equal(values.DTSTART, expectedUtc[event.id]);
    assert.equal(values.UID, unpack(createEventCalendar(event, generatedAt)).UID, 'Individual and full-schedule downloads identify the same event');
    collectionUids.add(values.UID);
  });
  assert.equal(collectionUids.size, 5);
  const collectionResponse = allDatesRoute.GET();
  assert.equal(collectionResponse.status, 200);
  assert.equal(collectionResponse.headers.get('content-type'), 'text/calendar; charset=utf-8');
  assert.equal(collectionResponse.headers.get('content-disposition'), 'attachment; filename="GuriKiReet-All-Celebrations.ics"');
  unpack(await collectionResponse.text(), 5);

  const edited = {
    ...celebrations[0],
    note: 'A long note: ' + 'é🧡'.repeat(60) + '\nLOCATION:Other venue; backslash \\ and comma,',
  };
  const editedValues = unpack(createEventCalendar(edited, generatedAt));
  assert.ok(editedValues.DESCRIPTION.includes('é🧡'.repeat(60)), 'Fold/unfold preserves multi-byte characters');
  assert.ok(editedValues.DESCRIPTION.includes('\\nLOCATION:Other venue\\; backslash \\\\ and comma\\,'), 'Newlines and punctuation cannot become calendar properties');
  assert.ok(editedValues.LOCATION.startsWith('Starland Banquets'), 'Description text cannot replace the venue');

  const missing = await route.GET(new Request('https://example.test/events/missing/calendar.ics'), { params: Promise.resolve({ eventId: 'missing' }) });
  assert.equal(missing.status, 404);
  assert.equal(route.dynamic, 'force-static');
  assert.equal(route.dynamicParams, false);
  assert.equal(route.generateStaticParams().map(item => item.eventId).join(','), Object.keys(expectedUtc).join(','));
  console.log('Calendar checks passed: five individual events and full schedule, India start times, venues, stable IDs, UTF-8 formatting, download headers and unknown events.');
})().catch(error => { console.error(error); process.exitCode = 1; });
