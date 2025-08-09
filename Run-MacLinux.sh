#!/usr/bin/env bash
set -e

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js yüklü değil. Lütfen https://nodejs.org adresinden LTS sürümünü kurun."
  exit 1
fi

echo "Bağımlılıklar yükleniyor..."
npm i

echo "Geliştirme sunucusu başlatılıyor..."
npm run dev
