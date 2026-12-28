'use strict';
/**
 * Teste do apply-shared.ps1 (so Windows; usa um home temporario).
 *
 *   node --test scripts/sync/apply-shared.test.js
 */

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const SCRIPT = path.join(__dirname, 'apply-shared.ps1');
const LOCAL_TEXT = 'historico: hist\u00f3rico \u2014 n\u00e3o';
const SHARED_TEXT = 'configura\u00e7\u00e3o \u2014 padr\u00e3o';

function applyShared(home) {
  const args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', SCRIPT];
  const result = spawnSync('powershell', args, { encoding: 'utf8', env: { ...process.env, CLAUDE_HOME: home } });
  assert.strictEqual(result.status, 0, result.stdout + result.stderr);
}

test('preserva acentos e permissions ao aplicar mais de uma vez', { skip: process.platform !== 'win32' }, t => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'apply-shared-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const dir = path.join(home, '.claude');
  const local = path.join(dir, 'settings.json');
  fs.mkdirSync(dir);
  fs.writeFileSync(local, JSON.stringify({ permissions: { allow: [LOCAL_TEXT] } }), 'utf8');
  fs.writeFileSync(path.join(dir, 'settings.shared.json'), JSON.stringify({ env: { TEXTO: SHARED_TEXT } }), 'utf8');

  applyShared(home);
  applyShared(home);

  const result = JSON.parse(fs.readFileSync(local, 'utf8'));
  assert.deepStrictEqual(result.permissions.allow, [LOCAL_TEXT]);
  assert.strictEqual(result.env.TEXTO, SHARED_TEXT);
});
