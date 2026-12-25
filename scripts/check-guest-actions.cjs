const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const moduleResult = { exports: {} };
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/guest-actions.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, { module: moduleResult, exports: moduleResult.exports });
const { copyGuestText, shareGuestLink } = moduleResult.exports;

(async () => {
  const writes = [];
  const clipboard = { async writeText(text) { writes.push(text); } };
  const address = 'Our residence, Sainik Colony, Sector 49, Faridabad';
  assert.equal(await copyGuestText(address, { clipboard }), true);
  assert.equal(writes.pop(), address);
  assert.equal(await copyGuestText(address, {}), false);
  const deniedClipboard = { async writeText() { throw new Error('Access denied'); } };
  assert.equal(await copyGuestText(address, { clipboard: deniedClipboard }), false);

  const data = { title: 'Our wedding', text: 'Celebrate with us. #GuriKiReet', url: 'https://example.test/' };
  const shared = [];
  assert.equal(await shareGuestLink(data, { clipboard, async share(value) { shared.push(value); } }), 'shared');
  assert.equal(shared.length, 1);
  assert.equal(shared[0], data);
  assert.equal(writes.length, 0, 'Successful sharing does not overwrite the clipboard');

  assert.equal(await shareGuestLink(data, { clipboard, async share() { throw { name: 'AbortError' }; } }), 'cancelled');
  assert.equal(writes.length, 0, 'Cancelling the share sheet does not copy or trigger a second action');
  assert.equal(await shareGuestLink(data, { clipboard }), 'copied');
  assert.equal(writes.pop(), data.url, 'Fallback copies only the clean home URL');
  assert.equal(await shareGuestLink(data, { clipboard, async share() { throw new Error('Sharing unavailable'); } }), 'copied');
  assert.equal(writes.pop(), data.url);
  assert.equal(await shareGuestLink(data, { clipboard: deniedClipboard }), 'manual');
  assert.equal(await shareGuestLink(data, {}), 'manual');
  console.log('Guest action checks passed: address copying, native sharing, cancellation, denied/missing APIs and manual-copy fallbacks.');
})().catch(error => { console.error(error); process.exitCode = 1; });
