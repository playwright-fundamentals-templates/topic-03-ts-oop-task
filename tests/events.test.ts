import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

interface EcoEventInstance {
  title(): string;
  when(): string;
}

interface OfflineEventInstance extends EcoEventInstance {
  format(): string;
  place(): string;
}

interface OnlineEventInstance extends EcoEventInstance {
  format(): string;
  link(): string;
}

interface EventsModule {
  EcoEvent: new (title: string, date: string) => EcoEventInstance;
  OfflineEvent: new (title: string, date: string, city: string) => OfflineEventInstance;
  OnlineEvent: new (title: string, date: string, link: string) => OnlineEventInstance;
}

const source = readFileSync(new URL('../src/events.ts', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\/\/.*$/gm, '');

async function loadEvents(): Promise<EventsModule> {
  const events = (await import('../src/events.ts')) as Partial<EventsModule>;

  for (const name of ['EcoEvent', 'OfflineEvent', 'OnlineEvent'] as const) {
    assert.equal(
      typeof events[name],
      'function',
      `src/events.ts must export class ${name}`,
    );
  }

  return events as EventsModule;
}

describe('declarations', () => {
  it('exports the type, the interface, the base class, and two subclasses', () => {
    assert.match(source, /export\s+type\s+EventFormat\b/);
    assert.match(source, /export\s+interface\s+EventCard\b/);
    assert.match(source, /export\s+class\s+EcoEvent\b/);
    assert.match(
      source,
      /export\s+class\s+OfflineEvent\b[^\{]*\bextends\s+EcoEvent\b[^\{]*\bimplements\s+EventCard\b/,
    );
    assert.match(
      source,
      /export\s+class\s+OnlineEvent\b[^\{]*\bextends\s+EcoEvent\b[^\{]*\bimplements\s+EventCard\b/,
    );
  });
});

describe('EcoEvent', () => {
  it('returns the title and the date from the constructor', async () => {
    const { EcoEvent } = await loadEvents();
    const event = new EcoEvent('Park cleanup', '2026-04-12');

    assert.equal(event.title(), 'Park cleanup');
    assert.equal(event.when(), '2026-04-12');
  });
});

describe('OfflineEvent', () => {
  it('keeps its own title, date, and city', async () => {
    const { OfflineEvent } = await loadEvents();
    const park = new OfflineEvent('Park cleanup', '2026-04-12', 'Kyiv');
    const trees = new OfflineEvent('Tree planting', '2026-03-01', 'Lviv');

    assert.equal(park.title(), 'Park cleanup');
    assert.equal(park.when(), '2026-04-12');
    assert.equal(park.place(), 'Kyiv');
    assert.equal(park.format(), 'offline');

    assert.equal(trees.title(), 'Tree planting');
    assert.equal(trees.place(), 'Lviv');
    assert.equal(park.place(), 'Kyiv');
  });

  it('is an EcoEvent', async () => {
    const { EcoEvent, OfflineEvent } = await loadEvents();
    const park = new OfflineEvent('Park cleanup', '2026-04-12', 'Kyiv');

    assert.equal(park instanceof EcoEvent, true);
    assert.equal(park.title(), 'Park cleanup');
    assert.equal(park.format(), 'offline');
  });
});

describe('OnlineEvent', () => {
  it('keeps its own title, date, and link', async () => {
    const { OnlineEvent } = await loadEvents();
    const webinar = new OnlineEvent(
      'Waste sorting webinar',
      '2026-04-18',
      'https://meet.example/sort',
    );

    assert.equal(webinar.title(), 'Waste sorting webinar');
    assert.equal(webinar.when(), '2026-04-18');
    assert.equal(webinar.link(), 'https://meet.example/sort');
    assert.equal(webinar.format(), 'online');
  });

  it('is an EcoEvent', async () => {
    const { EcoEvent, OnlineEvent } = await loadEvents();
    const webinar = new OnlineEvent(
      'Waste sorting webinar',
      '2026-04-18',
      'https://meet.example/sort',
    );

    assert.equal(webinar instanceof EcoEvent, true);
    assert.equal(webinar.title(), 'Waste sorting webinar');
    assert.equal(webinar.format(), 'online');
  });
});
