# Картонтоль (Web_Karton) — файлы для превращения в приложение (PWA)

Эта папка — **временная**, она не относится к проекту RaschetZP. Она нужна только,
чтобы перенести готовые файлы в репозиторий **DeeMan178/Web_Karton**.
После переноса папку `export/` из RaschetZP можно удалить.

## Что здесь лежит

| Файл | Назначение |
|---|---|
| `index.html` | Полная готовая версия страницы «Картонтоль — Расчёт» (редактирование рулонов, окно списка, выделение полей) **+ PWA**: meta-теги установки, ссылка на манифест, регистрация service worker. Заменяет собой `index.html` в корне Web_Karton. |
| `manifest.json` | Описание приложения для телефона: имя «Картонтоль», полноэкранный режим (`standalone`), тёмная тема, иконка. |
| `sw.js` | Service worker: работа без интернета (сначала сеть, при сбое — кэш). |
| `icon.svg` | Иконка «рулон картона» (текстовый SVG, понимается Chrome/Яндекс/Samsung Internet на Android). |

## Что нужно сделать в репозитории Web_Karton

1. Взять эти 4 файла и положить в **корень** `Web_Karton`, заменив существующий `index.html`.
   Получить файлы можно, например, через GitHub API (ветка `arena/b2acf6b5-raschetzp` репозитория `DeeMan178/RaschetZP`, путь `export/Web_Karton/`):
   `gh api "repos/DeeMan178/RaschetZP/contents/export/Web_Karton/<имя файла>?ref=arena/b2acf6b5-raschetzp" --jq .content | base64 -d > <имя файла>`
   либо `git clone --depth 1 --branch arena/b2acf6b5-raschetzp https://github.com/DeeMan178/RaschetZP.git`.
2. Проверить: `index.html` содержит `<link rel="manifest" href="manifest.json">` и регистрацию `sw.js`; `manifest.json` — валидный JSON.
3. Закоммитить, открыть pull request в `main`, смёржить.
4. Убедиться, что GitHub Pages пересобрался (`gh api repos/DeeMan178/Web_Karton/pages/builds/latest`), сайт https://deeman178.github.io/Web_Karton/ отдаёт `manifest.json`, `sw.js`, `icon.svg` (HTTP 200).

## Как установить на телефон (после публикации)

- **Android (Chrome, Яндекс Браузер, Samsung Internet):** открыть сайт → меню ⋮ → «Установить приложение» / «Добавить на главный экран». Открывается на весь экран, без адресной строки, работает офлайн.
- **iPhone (только Safari):** «Поделиться» → «На экран „Домой“». Откроется как приложение. iOS не понимает SVG-иконку — возьмёт снимок экрана; при желании добавить PNG `apple-touch-icon.png` (любая картинка 180×180) и строку `<link rel="apple-touch-icon" href="apple-touch-icon.png">` после `<link rel="manifest" …>`.

## Примечания

- Логика расчётов в `index.html` не менялась относительно версии, уже лежащей в main (коммит f81b526), кроме добавления PWA-тегов и скрипта регистрации service worker; все 56 автопроверок (jsdom) пройдены.
- Кэш service worker именуется `kartontol-v1`; при существенных изменениях страницы в будущем увеличьте версию в `CACHE`, чтобы старый кэш сбрасывался.
- `Картон.html` в корне Web_Karton — устаревший дубликат первой версии, к PWA отношения не имеет.
