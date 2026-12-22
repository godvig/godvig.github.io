import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placeNames } from './mapNames.js';

const place = (id, x, y, more) => ({ id, x, y, r: 7, gap: 11, width: 60, ...more });
const sides = (names, scale = 1, width = 960) => Object.fromEntries(placeNames(names, scale, width));

test('names with room around them all go to the right of their symbol', () => {
  assert.deepEqual(sides([place('a', 100, 100), place('b', 100, 130), place('c', 300, 100)]), { a: 'right', b: 'right', c: 'right' });
});

test('a name that would land on another name goes to the left', () => {
  assert.deepEqual(sides([place('a', 100, 100), place('b', 100, 110)]), { a: 'right', b: 'left' });
});

test('a name that has no room on either side is left out', () => {
  // the name of a covers the right side of b, the name of c the left side
  assert.deepEqual(sides([place('a', 100, 100), place('c', 10, 110), place('b', 100, 110)]), { a: 'right', c: 'right' });
});

test('a name does not cover the symbol of another named place', () => {
  assert.deepEqual(sides([place('a', 300, 100), place('b', 260, 104)]), { a: 'right', b: 'left' });
});

test('the selected place keeps its name even without room', () => {
  const crowd = always => sides([place('a', 100, 100, { always }), place('b', 130, 100), place('c', 70, 100)]).a;
  assert.equal(crowd(false), undefined);
  assert.equal(crowd(true), 'right');
});

test('a name that would leave the map goes to the left', () => {
  assert.deepEqual(sides([place('a', 920, 100)]), { a: 'left' });
});

test('on a small screen names are larger, so they need more room', () => {
  const two = [place('a', 300, 100), place('b', 300, 118)];
  assert.deepEqual(sides(two), { a: 'right', b: 'right' });
  assert.deepEqual(sides(two, 2), { a: 'right', b: 'left' });
});
