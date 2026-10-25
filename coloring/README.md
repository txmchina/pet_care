# Kitty 填色乐园

给 3–6 岁小朋友玩的填色小游戏，纯静态单页（`index.html`），无需构建。

- 7 张图：撑雨伞、收礼物、大苹果、小鸭子、彩虹、吹泡泡、生日蛋糕
- 点颜色 → 点图画区域即可涂色；✨ 魔法彩虹色、🩹 橡皮擦、撤销、重来、保存为图片
- 涂满一张会放彩带庆祝，缩略图打上 ⭐；进度自动保存在浏览器里
- 手机、平板（横竖屏）、电脑均可用

## 本地预览

```bash
npx serve coloring   # 或直接用浏览器打开 coloring/index.html
```

## 部署到腾讯云 CloudBase 静态托管

1. 在 CloudBase 控制台开通环境和「静态网站托管」，记下环境 ID
2. 在访问管理（CAM）创建一个只授权 CloudBase 的子账号 API 密钥
3. 设置环境变量后执行：

```bash
export TENCENTCLOUD_SECRET_ID=...
export TENCENTCLOUD_SECRET_KEY=...
export CLOUDBASE_ENV_ID=...
./coloring/deploy.sh
```

部署后访问：`https://<环境默认域名>/coloring/`

> 图中 Hello Kitty 形象版权归三丽鸥所有，本项目仅供家庭非商业使用。

## 用 GitHub Actions 自动部署

工作流：`.github/workflows/deploy-coloring.yml`。`coloring/` 有改动推送到 `master` 或 `feature/kitty-coloring` 时自动部署，也可以在 Actions 页面手动运行。

在仓库 Settings → Secrets and variables → Actions 中添加：

| Secret | 说明 |
| --- | --- |
| `TENCENTCLOUD_SECRET_ID` | CAM 子账号 SecretId |
| `TENCENTCLOUD_SECRET_KEY` | CAM 子账号 SecretKey |
| `CLOUDBASE_ENV_ID` | CloudBase 环境 ID |
