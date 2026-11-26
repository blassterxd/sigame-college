# SIGame Local (форк sigameforhome) для сервера колледжа.
# Код игры скачивается с GitHub при сборке, в нашем репозитории хранятся только Dockerfile и compose.
FROM node:22-bookworm

# Откуда брать код и какую ветку/коммит. Для стабильности можно указать конкретный коммит в REF.
ARG REPO=https://github.com/Deadluff/sigameforhome.git
ARG REF=main

# ffmpeg нужен для перекодирования видео из пакетов под iPhone/iPad (необязательно, но полезно)
RUN apt-get update \
 && apt-get install -y --no-install-recommends ffmpeg \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app
RUN git clone "$REPO" . \
 && git checkout "$REF"

# Устанавливаем зависимости и собираем клиент заранее, чтобы запуск был быстрым
RUN npm install && npm run build

ENV PORT=3000
EXPOSE 3000

# Здесь хранятся пакеты вопросов и сохранённое состояние комнаты
VOLUME ["/app/packs", "/app/data"]

CMD ["npm", "start"]
