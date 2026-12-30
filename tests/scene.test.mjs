import { test } from 'node:test';
import assert from 'node:assert/strict';
import { feesten } from '../js/scene-hemel.js';
import { tekenVuurwerk } from '../js/scene-figuren.js';
import { LICHT } from '../js/scene-basis.js';

test('oud en nieuw is actief op 31 december en 1 januari', () => {
  const oudjaar = feesten(new Date(2026, 11, 31, 23, 55));
  assert.equal(oudjaar.oudEnNieuw, true);
  assert.equal(oudjaar.kerst, true);

  const nieuwjaar = feesten(new Date(2027, 0, 1, 0, 5));
  assert.equal(nieuwjaar.oudEnNieuw, true);
  assert.equal(nieuwjaar.kerst, true);
});

test('oud en nieuw is niet actief op 30 december, 2 januari of andere dagen', () => {
  assert.equal(feesten(new Date(2026, 11, 30, 12, 0)).oudEnNieuw, false);
  assert.equal(feesten(new Date(2027, 0, 2, 12, 0)).oudEnNieuw, false);
  assert.equal(feesten(new Date(2026, 3, 27, 12, 0)).oudEnNieuw, false);
});

test('tekenVuurwerk tekent lichtgevende pixels binnen het beeld', () => {
  const pixels = [];
  const b = {
    px(x, y, c) {
      pixels.push({ x: Math.round(x), y: Math.round(y), c });
    }
  };
  tekenVuurwerk(b, 200, 1.8, true);
  assert.ok(pixels.length > 0, 'verwacht minstens één vuurwerkpixel');
  for (const p of pixels) {
    assert.ok(p.x >= 0 && p.x < 200, `x buiten beeld: ${p.x}`);
    assert.ok(p.y >= 0 && p.y < 100, `y buiten beeld: ${p.y}`);
    assert.ok(LICHT.has(p.c), 'vuurwerkpixels moeten zelflichtend zijn');
  }
});
