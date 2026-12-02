// Сравнивает ключи оригинального украинского словаря и нашего русского. Только печатает отчёт, сборку не ломает.
import { pathToFileURL } from 'node:url';

try {
  const orig = (await import(pathToFileURL(process.argv[2]))).uk;
  const ru = (await import(pathToFileURL(process.argv[3]))).uk;
  const missing = Object.keys(orig).filter((k) => !(k in ru));
  const extra = Object.keys(ru).filter((k) => !(k in orig));
  console.log(`[check-ru] в оригинале ${Object.keys(orig).length}, в русском ${Object.keys(ru).length}`);
  console.log(`[check-ru] НЕ переведено (${missing.length}):`, missing);
  console.log(`[check-ru] лишние ключи (${extra.length}):`, extra);
} catch (e) {
  console.log('[check-ru] проверка пропущена:', e.message);
}
