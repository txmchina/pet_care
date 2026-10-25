#!/usr/bin/env bash
# 把填色游戏部署到腾讯云 CloudBase 静态托管
# 需要的环境变量：TENCENTCLOUD_SECRET_ID、TENCENTCLOUD_SECRET_KEY、CLOUDBASE_ENV_ID
set -euo pipefail
cd "$(dirname "$0")"

: "${TENCENTCLOUD_SECRET_ID:?缺少 TENCENTCLOUD_SECRET_ID}"
: "${TENCENTCLOUD_SECRET_KEY:?缺少 TENCENTCLOUD_SECRET_KEY}"
: "${CLOUDBASE_ENV_ID:?缺少 CLOUDBASE_ENV_ID}"

TCB="npx -y -p @cloudbase/cli@3.8.9 tcb"
$TCB login --apiKeyId "$TENCENTCLOUD_SECRET_ID" --apiKey "$TENCENTCLOUD_SECRET_KEY"
$TCB hosting deploy index.html coloring/index.html --verify -e "$CLOUDBASE_ENV_ID"
$TCB hosting detail -e "$CLOUDBASE_ENV_ID"
