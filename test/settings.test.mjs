// The settings (lanes, jump, duck) stay after a new start. The page has another port at each start, so localStorage forgets them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('settings: a file keeps them, not the localStorage of an address that changes', () => {
  assert.match(read('main.js'), /srv\.listen\(0,/); // a free port: with a fixed port this test is not necessary
  assert.doesNotMatch(read('renderer/app.js'), /localStorage\./);
  assert.match(read('renderer/app.js'), /window\.surfSettings\?\.get\(\)[\s\S]*window\.surfSettings\?\.set\(/);
  for (const op of ['settings:get', 'settings:set']) for (const f of ['main.js', 'preload.js']) assert.ok(read(f).includes(`'${op}'`), `${op} in ${f}`);
});
