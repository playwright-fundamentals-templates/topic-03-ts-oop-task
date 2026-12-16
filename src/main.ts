import { OfflineEvent, OnlineEvent } from './events.ts';
import type { EventCard } from './events.ts';

const park = new OfflineEvent('Park cleanup', '2026-04-12', 'Kyiv');
const webinar = new OnlineEvent(
  'Waste sorting webinar',
  '2026-04-18',
  'https://meet.example/sort',
);

const cards: EventCard[] = [park, webinar];

for (const card of cards) {
  console.log(`${card.title()} — ${card.format()}`);
}

console.log(park.place(), park.when());
console.log(webinar.link(), webinar.when());
