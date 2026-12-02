# SIGame Local (форк sigameforhome) для сервера колледжа, с русским языком.
FROM node:22-bookworm

# Версия кода зафиксирована, чтобы обновления автора не ломали патчи.
ARG REPO=https://github.com/Deadluff/sigameforhome.git
ARG REF=069f37b1c0996943b47ad2918f063959e7ac9800

# ffmpeg нужен для перекодирования видео из пакетов под iPhone/iPad
RUN apt-get update \
 && apt-get install -y --no-install-recommends ffmpeg \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app
RUN git clone "$REPO" . \
 && git checkout "$REF"

# Русификация: отчёт о покрытии (ничего не ломает), затем патч
COPY patches/ /patches/
RUN node --experimental-strip-types /patches/check-ru.mjs /app/client/src/i18n.uk.ts /patches/i18n.ru.ts 2>&1 | grep -v -i "ExperimentalWarning\|trace-warnings" || true
RUN node /patches/apply-ru.mjs

RUN npm install && npm run build

ENV PORT=3000
EXPOSE 3000

VOLUME ["/app/packs", "/app/data"]

CMD ["npm", "start"]
