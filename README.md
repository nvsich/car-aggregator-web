# Car Aggregator Mini App

Telegram Mini App для управления фильтрами и просмотра объявлений.

## Установка

```bash
npm install
```

## Запуск

```bash
npm run dev
```

Приложение будет доступно по адресу `http://localhost:3000`

## Тестирование с публичной ссылкой (без деплоя)

Для тестирования Telegram Mini App без полноценного деплоя используйте туннелинг сервисы:

### Вариант 1: ngrok (рекомендуется)

1. Установите ngrok: https://ngrok.com/download
2. Запустите приложение: `npm run dev`
3. В отдельном терминале запустите:
   ```bash
   ngrok http 3000
   ```
4. Скопируйте HTTPS URL (например: `https://abc123.ngrok.io`)
5. Используйте этот URL в настройках бота через BotFather

### Вариант 2: localtunnel (без регистрации)

1. Установите глобально: `npm install -g localtunnel`
2. Запустите приложение: `npm run dev`
3. В отдельном терминале запустите:
   ```bash
   lt --port 3000
   ```
4. Скопируйте предоставленный URL

### Вариант 3: Cloudflare Tunnel

1. Установите cloudflared: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/
2. Запустите приложение: `npm run dev`
3. В отдельном терминале запустите:
   ```bash
   cloudflared tunnel --url http://localhost:3000
   ```
4. Скопируйте предоставленный URL

## Сборка

```bash
npm run build
```

## Использование в Telegram

1. Получите публичную ссылку через туннелинг (см. выше) или разместите на хостинге
2. Настройте бота через BotFather:
   - Откройте @BotFather в Telegram
   - Выберите вашего бота
   - Используйте команду `/newapp` или `/setmenubutton`
   - Укажите URL вашего приложения
