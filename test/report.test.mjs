// "Report a Bug": the parts that must stay wired. The look and the real clicks were checked on CI runners.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('Report a Bug: in the app files, both windows and the packed files', () => {
  assert.match(read('renderer/publik-report.js'), /APP_SLUG = "surfcam"/);
  assert.match(read('electron-report.cjs'), /\/api\/report[\s\S]*Report a Bug/);
  assert.ok(JSON.parse(read('package.json')).build.files.includes('electron-report.cjs'));
  assert.match(read('main.js'), /setupReport\(/);
  assert.match(read('renderer/index.html'), /publik-report\.js/);
  assert.match(read('renderer/app.js'), /target: '#buttons'/);
  for (const f of ['preload.js', 'publik-gate-preload.cjs']) assert.match(read(f), /publikReportBridge/);
  assert.match(read('publik-gate.cjs'), /PublikReport\.mount/);
  // the game has its sound button in the corner: the top right button stands below it
  assert.match(read('renderer/style.css'), /publik-report\[floating\] \{ --pr-top:/);
  // the step: the page has a new address at each start, so a file keeps "seen"
  assert.match(read('renderer/app.js'), /PublikReport\.step\(\{ store: window\.surfStep/);
  assert.match(read('main.js'), /feedback-step:set/);
  // the sign-in page puts this file into a <script> tag
  assert.doesNotMatch(read('renderer/publik-report.js'), /<\/script/i);
});
