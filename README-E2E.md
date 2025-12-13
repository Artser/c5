# E2E тесты с Playwright

## Установка

Все зависимости уже установлены. Для установки браузеров используйте:

```powershell
npx playwright install
```

Или только Chromium:

```powershell
npx playwright install chromium
```

## Запуск тестов

### Базовый запуск (headless режим):
```powershell
npm run test:e2e
```

### Запуск с видимым браузером:
```powershell
npm run test:e2e:headed
```

### Запуск с UI интерфейсом:
```powershell
npm run test:e2e:ui
```

### Запуск в режиме отладки:
```powershell
npm run test:e2e:debug
```

### Запуск только в Chromium:
```powershell
npx playwright test --project=chromium
```

## Структура тестов

E2E тесты находятся в директории `e2e/calculator.spec.js` и покрывают:

- ✅ Ввод чисел (0-9, десятичные числа)
- ✅ Операции (сложение, вычитание, умножение, деление)
- ✅ Отображение результатов (включая отрицательные и дробные числа)
- ✅ Деление на ноль (проверка ошибки)
- ✅ Функции управления (очистка, удаление последнего символа)
- ✅ Интеграционные сценарии

## Настройка

Конфигурация Playwright находится в `playwright.config.js`. По умолчанию настроено:
- Локальный сервер на порту 3000
- Тесты для Chromium, Firefox и WebKit
- Автоматический запуск HTTP-сервера перед тестами

