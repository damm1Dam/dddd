# Настройка Telegram Web App

## Шаги для развертывания

### 1. Загрузка файлов на сервер

Загрузите все файлы проекта на веб-сервер с поддержкой HTTPS:
- `index.html`
- `styles.css`
- `app.js`
- `data.js`

Пример URL: `https://yourdomain.com/chemmy/index.html`

### 2. Создание бота

1. Откройте Telegram и найдите [@BotFather](https://t.me/BotFather)
2. Отправьте команду `/newbot`
3. Следуйте инструкциям для создания бота
4. Сохраните токен бота

### 3. Настройка Web App

1. Отправьте BotFather команду `/newapp`
2. Выберите вашего бота
3. Укажите название приложения: "Химические цепочки"
4. Укажите описание: "Приложение для изучения химических реакций"
5. Загрузите фото (опционально)
6. Укажите URL вашего приложения: `https://yourdomain.com/chemmy/index.html`
7. Укажите короткое имя для приложения

### 4. Создание кнопки меню (опционально)

Вы можете добавить кнопку меню в бота:

```javascript
// Используйте Bot API для установки меню
const menuButton = {
    type: "web_app",
    text: "Открыть приложение",
    web_app: {
        url: "https://yourdomain.com/chemmy/index.html"
    }
};
```

### 5. Тестирование

1. Откройте вашего бота в Telegram
2. Нажмите на кнопку меню или отправьте команду `/start`
3. Нажмите на кнопку Web App
4. Приложение должно открыться в полноэкранном режиме

## Особенности Telegram Web App

### Инициализация

Приложение автоматически инициализируется через Telegram Web App API:

```javascript
let tg = window.Telegram.WebApp;
tg.ready();
tg.expand(); // Разворачивает приложение на весь экран
```

### Доступные методы

- `tg.ready()` - инициализация
- `tg.expand()` - развертывание на весь экран
- `tg.close()` - закрытие приложения
- `tg.MainButton` - кнопка внизу экрана
- `tg.BackButton` - кнопка назад
- `tg.sendData(data)` - отправка данных боту

## Безопасность

1. Используйте HTTPS для всех запросов
2. Проверяйте данные через `tg.initData` для безопасности
3. Не храните чувствительные данные в localStorage

## Отладка

Для отладки в браузере:
1. Откройте DevTools (F12)
2. Проверьте консоль на ошибки
3. Используйте `window.Telegram.WebApp` для доступа к API

## Полезные ссылки

- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Telegram Web App API](https://core.telegram.org/bots/webapps)
- [BotFather](https://t.me/BotFather)

