# Homework. TypeScript OOP — events

GreenCity events are either offline (they happen in a city) or online (they have a link). Both share a title and a date. Describe that in `src/events.ts` with a type, an interface, a base class, and two subclasses. The file is empty.

You need Node.js 22 or newer and the dependencies from `package.json` (TypeScript 7).

```bash
npm install
npm test
npm start
npm run typecheck
```

`npm test` is the automatic check. On the empty file it fails because the classes are not exported yet. `npm start` prints the sample program in `src/main.ts`. `npm run typecheck` checks the types. Until the classes are exported, typecheck reports missing exports in `src/main.ts`. Leave that file as it is and add the exports in `src/events.ts`.

GitHub Actions runs `npm test`, then `npm run typecheck`, on every push and pull request. The workflow is `.github/workflows/ci.yml`. The empty starter fails that check.

Do not change `src/main.ts` or `tests/events.test.ts`. Do not rename the exports. Tests import `EventFormat`, `EventCard`, `EcoEvent`, `OfflineEvent`, and `OnlineEvent` from `src/events.ts`.

## What to create

Write all of this in `src/events.ts` and export it.

1. **Type** `EventFormat`. Only the two string literals `'online'` and `'offline'`.
2. **Interface** `EventCard`. Two methods: `title(): string` and `format(): EventFormat`.
3. **Class** `EcoEvent`. Stores a title and a date. `title()` returns the title. `when()` returns the date. `OfflineEvent` and `OnlineEvent` inherit these two methods.
4. **Subclass** `OfflineEvent`. It extends `EcoEvent` and implements `EventCard`. It also stores a city. The constructor takes the title, the date, and the city, and calls `super(title, date)`. `format()` returns `'offline'`. `place()` returns the city.
5. **Subclass** `OnlineEvent`. It extends `EcoEvent` and implements `EventCard`. It also stores a link. The constructor takes the title, the date, and the link, and calls `super(title, date)`. `format()` returns `'online'`. `link()` returns the link.

Two objects keep their own data. A second event does not change the title, the date, the city, or the link of the first one.

`src/main.ts` uses this constructor order:

```ts
new OfflineEvent(title, date, city)
new OnlineEvent(title, date, link)
```

Both objects are stored in an `EventCard[]`, so each subclass has to satisfy the interface. The tests also check that an `OfflineEvent` and an `OnlineEvent` are instances of `EcoEvent`.

## Project rules

Declare every property on the class and assign it in the constructor. Do not declare properties in the constructor parameter list: `constructor(private readonly city: string)` does not run under Node.js type stripping, and `erasableSyntaxOnly` in `tsconfig.json` rejects it.

Keep `export` on the type, the interface, and the three classes. Keep `extends EcoEvent` and `implements EventCard` on both subclasses.

## Expected output

`npm start` prints:

```text
Park cleanup — offline
Waste sorting webinar — online
Kyiv 2026-04-12
https://meet.example/sort 2026-04-18
```
