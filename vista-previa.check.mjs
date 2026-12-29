import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const leer = (ruta, codificacion = 'utf8') => readFileSync(new URL(ruta, import.meta.url), codificacion);

test('la portada declara la vista previa con una imagen de 1200x630 que existe', () => {
  const html = leer('index.html');
  for (const nombre of ['title', 'description', 'image', 'url', 'type', 'site_name', 'locale']) assert.ok(html.includes(`property="og:${nombre}"`), nombre);
  assert.ok(html.includes('property="og:image" content="https://cuadros-neon.web.app/og-image.png"'));
  const png = leer('public/og-image.png', null);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
});

test('el sitio no apunta al dominio que ya no existe', () => {
  for (const ruta of ['index.html', 'public/robots.txt', 'public/sitemap.xml', 'scripts/generate-sitemap.ts', 'src/composables/useSEO.ts']) assert.ok(!leer(ruta).includes('cuadros-neon-led.web.app'), ruta);
});
