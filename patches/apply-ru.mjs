// Подменяет украинский перевод русским и правит несколько строк в клиенте.
// Если какая-то обязательная строка не найдена, сборка останавливается с понятной ошибкой.
import fs from 'node:fs';

const APP = process.env.APP_DIR ?? '/app';
const PATCHES = process.env.PATCHES_DIR ?? '/patches';

function patch(file, required, optional = []) {
  let text = fs.readFileSync(file, 'utf8');
  for (const [from, to] of required) {
    if (!text.includes(from)) throw new Error(`В ${file} не найдено: ${from}. Версия кода изменилась?`);
    text = text.split(from).join(to);
  }
  for (const [from, to] of optional) text = text.split(from).join(to);
  fs.writeFileSync(file, text);
  console.log('patched', file);
}

fs.copyFileSync(`${PATCHES}/i18n.ru.ts`, `${APP}/client/src/i18n.uk.ts`);
console.log('русский словарь установлен вместо i18n.uk.ts');

patch(
  `${APP}/client/src/i18n.ts`,
  [
    ["startsWith('uk')", "startsWith('ru')"],
    ["PluralRules('uk')", "PluralRules('ru')"],
  ],
  [['document.documentElement.lang = lang', "document.documentElement.lang = lang === 'uk' ? 'ru' : lang"]],
);

patch(`${APP}/client/index.html`, [['data-lang="uk" lang="uk">Українська<', 'data-lang="uk" lang="ru">Русский<']]);
