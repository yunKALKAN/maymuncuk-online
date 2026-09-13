#!/usr/bin/env bash
# Maymuncuk.online — mios-core tam kurulum
# root@mios-core:~# bash install-mios-core.sh
#
# Beklenen paket: /root/maymuncuk.tgz  (yoksa /opt/maymuncuk zaten dolu olmalı)
set -euo pipefail

if [[ ${EUID:-0} -ne 0 ]]; then
  echo "Bu script root ile çalışır." >&2
  exit 1
fi

DOMAIN="maymuncuk.online"
APP_DIR="/opt/maymuncuk"
APP_USER="maymuncuk"
ENV_FILE="/etc/maymuncuk.env"
TARBALL="/root/maymuncuk.tgz"
NODE_MAJOR="22"

export DEBIAN_FRONTEND=noninteractive

echo "==> Sistem paketleri"
if command -v apt-get >/dev/null 2>&1; then
  apt-get update -y
  apt-get install -y ca-certificates curl gnupg nginx postgresql postgresql-contrib ufw
  if ! command -v node >/dev/null 2>&1 || ! node -v | grep -q "^v${NODE_MAJOR}"; then
    curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash -
    apt-get install -y nodejs
  fi
else
  echo "Debian/Ubuntu bekleniyor (apt-get yok)." >&2
  exit 1
fi

node -v
npm -v

echo "==> Uygulama kullanıcısı ve dizin"
id -u "$APP_USER" >/dev/null 2>&1 || useradd --system --home "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$APP_DIR" /var/www/letsencrypt

if [[ -f "$TARBALL" ]]; then
  echo "==> Kaynak paketi açılıyor: $TARBALL"
  rm -rf "$APP_DIR"
  mkdir -p "$APP_DIR"
  tar -xzf "$TARBALL" -C "$APP_DIR" --strip-components=1
elif [[ -f "$APP_DIR/package.json" ]]; then
  echo "==> Mevcut kaynak kullanılacak: $APP_DIR"
else
  echo "Kaynak yok. maymuncuk.tgz dosyasını /root/maymuncuk.tgz olarak koy, tekrar çalıştır." >&2
  exit 1
fi

echo "==> Gizli değerler"
DB_PASS="$(openssl rand -hex 16)"
AUTH_SECRET="$(openssl rand -hex 32)"
if [[ -f "$ENV_FILE" ]]; then
  echo "    $ENV_FILE duruyor, üzerine yazılmadı."
else
  cat > "$ENV_FILE" <<EOF
NODE_ENV=production
VITE_AUTH_ENABLED=true
BETTER_AUTH_URL=https://${DOMAIN}
BETTER_AUTH_SECRET=${AUTH_SECRET}
DATABASE_URL=postgresql://${APP_USER}:${DB_PASS}@127.0.0.1:5432/maymuncuk
NITRO_PRESET=node-server
HOST=127.0.0.1
PORT=3000
NITRO_HOST=127.0.0.1
NITRO_PORT=3000
EOF
  chmod 640 "$ENV_FILE"
  chown root:"$APP_USER" "$ENV_FILE"
  echo "    $ENV_FILE yazıldı."
fi

echo "==> Postgres"
systemctl enable --now postgresql
sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname='${APP_USER}'" | grep -q 1 || \
  sudo -u postgres psql -c "CREATE USER ${APP_USER} WITH PASSWORD '${DB_PASS}';"
sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='maymuncuk'" | grep -q 1 || \
  sudo -u postgres psql -c "CREATE DATABASE maymuncuk OWNER ${APP_USER};"
# Env dosyası önceden varsa şifreyi ezme; yeni kullanıcı şifresini env'den oku
if grep -q "CHANGE_ME_DB\|postgresql://${APP_USER}:" "$ENV_FILE"; then
  CURRENT_URL=$(grep '^DATABASE_URL=' "$ENV_FILE" | cut -d= -f2-)
  if [[ "$CURRENT_URL" == *CHANGE_ME_DB* ]]; then
    sed -i "s#CHANGE_ME_DB#${DB_PASS}#g" "$ENV_FILE"
  fi
fi
# Yeni kurulumda oluşturulan şifreyi kullanıcıya uygula
if [[ ! -f /root/.maymuncuk-db-inited ]]; then
  ENV_PASS="$(python3 - <<'PY'
import os,re
text=open("/etc/maymuncuk.env").read()
m=re.search(r"DATABASE_URL=postgresql://maymuncuk:([^@]+)@", text)
print(m.group(1) if m else "")
PY
)"
  if [[ -n "$ENV_PASS" ]]; then
    sudo -u postgres psql -c "ALTER USER ${APP_USER} WITH PASSWORD '${ENV_PASS}';"
  fi
  touch /root/.maymuncuk-db-inited
fi

echo "==> npm ci + production build"
chown -R "$APP_USER":"$APP_USER" "$APP_DIR"
cd "$APP_DIR"
# root olarak install, sonra sahiplik; native modüller için
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a
npm ci
NITRO_PRESET=node-server npm run build
chown -R "$APP_USER":"$APP_USER" "$APP_DIR"

if [[ ! -f "$APP_DIR/.output/server/index.mjs" ]]; then
  echo "Build çıktısı yok (.output/server/index.mjs). NITRO_PRESET=node-server kontrol et." >&2
  exit 1
fi

echo "==> systemd"
if [[ -f "$APP_DIR/deploy/maymuncuk.service" ]]; then
  cp "$APP_DIR/deploy/maymuncuk.service" /etc/systemd/system/maymuncuk.service
else
  cat > /etc/systemd/system/maymuncuk.service <<'UNIT'
[Unit]
Description=Maymuncuk.online gateway
After=network.target postgresql.service
Wants=postgresql.service
[Service]
Type=simple
User=maymuncuk
Group=maymuncuk
WorkingDirectory=/opt/maymuncuk
EnvironmentFile=/etc/maymuncuk.env
ExecStart=/usr/bin/node /opt/maymuncuk/.output/server/index.mjs
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true
[Install]
WantedBy=multi-user.target
UNIT
fi
systemctl daemon-reload
systemctl enable --now maymuncuk

echo "==> Nginx"
if [[ -f "$APP_DIR/deploy/nginx-maymuncuk.conf" ]]; then
  cp "$APP_DIR/deploy/nginx-maymuncuk.conf" /etc/nginx/sites-available/maymuncuk.online
else
  echo "nginx conf pakette yok, atlanıyor" >&2
fi
ln -sfn /etc/nginx/sites-available/maymuncuk.online /etc/nginx/sites-enabled/maymuncuk.online
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "==> Güvenlik duvarı"
ufw allow OpenSSH || true
ufw allow 80/tcp || true
ufw allow 443/tcp || true
ufw --force enable || true

echo
echo "Kurulum bitti."
echo "1) DNS: ${DOMAIN} ve www.${DOMAIN} bu sunucunun IP'sine A kaydı"
echo "2) Sertifika:  apt-get install -y certbot python3-certbot-nginx && certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}"
echo "3) Çiko model için /etc/maymuncuk.env içine XAI_API_KEY ekle, sonra: systemctl restart maymuncuk"
echo "4) Google/X bu sunucuda Grok broker kimliği olmadan çalışmaz. E-posta + parola çalışır."
echo "5) Durum:  systemctl status maymuncuk --no-pager"
echo
systemctl --no-pager --full status maymuncuk | head -n 20 || true
