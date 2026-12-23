import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { resolveConfig } from 'vite';
import { REQUIRED_FIREBASE_ENV, assertFirebaseEnv } from './scripts/firebase-env.ts';

const root = path.dirname(fileURLToPath(import.meta.url));
const completo = Object.fromEntries(REQUIRED_FIREBASE_ENV.map((key) => [key, 'valor']));

test('acepta la configuración completa', () => {
  assert.doesNotThrow(() => assertFirebaseEnv(completo));
});

for (const key of REQUIRED_FIREBASE_ENV) {
  test(`rechaza ${key} ausente, vacía o de ejemplo`, () => {
    for (const value of [undefined, ' ', 'your_api_key_here', 'your-project.firebaseapp.com']) {
      assert.throws(() => assertFirebaseEnv({ ...completo, [key]: value }), new RegExp(key));
    }
  });
}

test('vite build se corta sin configuración y el servidor de desarrollo no', async () => {
  const previo = Object.fromEntries(REQUIRED_FIREBASE_ENV.map((key) => [key, process.env[key]]));
  // Las variables del proceso tienen prioridad sobre los archivos .env.
  for (const key of REQUIRED_FIREBASE_ENV) process.env[key] = '';
  try {
    await assert.rejects(resolveConfig({ root }, 'build', 'production'), /Falta la configuración de Firebase/);
    await resolveConfig({ root }, 'serve', 'development');
  } finally {
    for (const [key, value] of Object.entries(previo)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
