# SIGame для локальной сети колледжа

Локальная версия «Своей игры» (проект Deadluff/sigameforhome): сервер и браузерный клиент, без доступа к серверам vladimirkhil.com.
В этом репозитории только Dockerfile и compose.yaml, код игры скачивается с GitHub при сборке.

## Запуск на сервере колледжа

1. Создайте проект на сервере (подставьте свою фамилию) и запишите путь и порты:
   ```bash
   ssh student@192.168.1.11
   newproject ivanov-sigame
   exit
   ```
2. Залейте эти файлы в свой публичный репозиторий на GitHub (`git add .`, `git commit`, `git push`).
3. На сервере:
   ```bash
   ssh student@192.168.1.11
   cd ~/projects/ivanov-sigame
   git init -q
   git remote add origin https://github.com/ВАШ_ЛОГИН/ВАШ_РЕПОЗИТОРИЙ.git
   git pull origin HEAD
   nano .env
   ```
   В `.env` оставьте `PORT1`, `PORT2` из вашего диапазона и добавьте `BIND_IP=0.0.0.0`.
4. Запуск (первая сборка идёт несколько минут):
   ```bash
   docker compose up -d --build
   docker compose ps
   ```
5. Откройте в браузере `http://192.168.1.11:PORT1/`. Первый, кто зашёл, выбирает роль **Ведущий**, остальные становятся игроками.
   Пакет вопросов `.siq` ведущий загружает в панели ведущего. Для общего экрана откройте `http://192.168.1.11:PORT1/?tv`.

## Несколько комнат
Один контейнер = одна комната. Вторая комната на порту PORT2:
```bash
docker compose --profile extra up -d
```

## Полезные команды
| Команда | Что делает |
| --- | --- |
| `docker compose ps` | состояние контейнеров |
| `docker compose logs --tail=50 room1` | последние сообщения сервера |
| `docker compose down` | остановить |
| `git pull origin HEAD && docker compose up -d --build` | обновить после изменений |

## Если не открывается
- Смотрите логи: `docker compose logs --tail=50 room1`.
- Если заходите по имени, а не по IP, добавьте в `.env` `ALLOWED_HOSTS=имя` и раскомментируйте строку в compose.yaml.
- Пакеты вопросов (`.siq`) скачайте заранее дома и загрузите через панель ведущего (до 200 МБ).
