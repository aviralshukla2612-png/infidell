#!/usr/bin/env bash
set -euo pipefail

# ============================================================
# Infidell Technology — One-Command VPS Deploy Script
# Usage: bash deploy.sh
# ============================================================

APP_NAME="infidell"
APP_DIR="/var/www/infidelltechnology.com"
REPO_URL="https://github.com/aviralshukla2612-png/infidell.git"
BRANCH="main"
PORT="3050"
DOMAIN="infidelltechnology.com"
NGINX_CONF="/etc/nginx/conf.d/${DOMAIN}.conf"

echo "=========================================="
echo " Deploying Infidell Technology"
echo " Domain : https://${DOMAIN}"
echo " App Dir: ${APP_DIR}"
echo " Port   : ${PORT}"
echo "=========================================="

# 1. Clone repo if first run, otherwise pull latest changes
if [ ! -d "${APP_DIR}/.git" ]; then
  echo "[1/6] Cloning repository..."
  mkdir -p "$(dirname "${APP_DIR}")"
  git clone -b "${BRANCH}" "${REPO_URL}" "${APP_DIR}"
  cd "${APP_DIR}"
else
  echo "[1/6] Pulling latest code from origin/${BRANCH}..."
  cd "${APP_DIR}"
  git fetch origin "${BRANCH}"
  git pull origin "${BRANCH}"
fi
echo "      Commit: $(git rev-parse --short HEAD) - $(git log -1 --pretty=%s)"

# 2. Ensure pnpm and pm2 are installed
echo "[2/6] Checking pnpm and pm2..."
if ! command -v pnpm >/dev/null 2>&1; then
  npm install -g pnpm
fi
if ! command -v pm2 >/dev/null 2>&1; then
  npm install -g pm2
fi

# 3. Install dependencies
echo "[3/6] Installing dependencies..."
pnpm install --frozen-lockfile || pnpm install

# 4. Build production Next.js app
echo "[4/6] Building Next.js production bundle..."
pnpm run build

# 5. Start or restart PM2 using Next.js JS binary directly
echo "[5/6] Restarting PM2 process '${APP_NAME}' on 127.0.0.1:${PORT}..."
if pm2 describe "${APP_NAME}" >/dev/null 2>&1; then
  pm2 delete "${APP_NAME}"
fi
pm2 start ./node_modules/next/dist/bin/next \
  --name "${APP_NAME}" \
  --interpreter node \
  -- start -p "${PORT}" -H 127.0.0.1
pm2 save

# 6. Configure Nginx only if missing (preserves existing Certbot SSL config)
echo "[6/6] Checking Nginx configuration..."
if [ ! -f "${NGINX_CONF}" ] && command -v nginx >/dev/null 2>&1; then
  cat <<EOF > "${NGINX_CONF}"
server {
    listen 80;
    server_name ${DOMAIN} www.${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:${PORT};
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF
  nginx -t && systemctl reload nginx
  echo "      Created ${NGINX_CONF} and reloaded Nginx."
elif command -v nginx >/dev/null 2>&1; then
  nginx -t && systemctl reload nginx
  echo "      Existing Nginx config verified and reloaded (SSL preserved)."
fi

# Health check
echo "------------------------------------------"
echo "Running health check..."
sleep 2
LOCAL_CODE="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:${PORT}/" || echo '000')"
PUBLIC_CODE="$(curl -s -o /dev/null -w '%{http_code}' "https://${DOMAIN}/" || echo '000')"
echo " Local  (http://127.0.0.1:${PORT}/) -> HTTP ${LOCAL_CODE}"
echo " Public (https://${DOMAIN}/)        -> HTTP ${PUBLIC_CODE}"
pm2 status "${APP_NAME}"
echo "=========================================="
if [ "${LOCAL_CODE}" = "200" ] && { [ "${PUBLIC_CODE}" = "200" ] || [ "${PUBLIC_CODE}" = "000" ]; }; then
  echo " Deployment completed successfully!"
else
  echo " Warning: Health check failed (local=${LOCAL_CODE}, public=${PUBLIC_CODE}). Check: pm2 logs ${APP_NAME}"
  exit 1
fi
