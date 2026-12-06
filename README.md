# 溜达虎科技官网 (www.ldtiger.com)

基于 Astro + Tailwind CSS 构建的企业官网，串联旗下 9 款产品、独立子站、App 合规与技术支持中心，同时平滑保留原 VuePress 算法专栏与线上证书文件。

## 本地开发

```bash
npm install
npm run dev      # 启动本地开发服务器
npm run build    # 构建静态产物到 dist/
npm run preview  # 本地预览构建结果
```

## 自动部署（GitHub Actions → 腾讯云 VPS）

推送到 `main` 分支后，[.github/workflows/deploy.yml](.github/workflows/deploy.yml) 会自动构建并将 `dist/` 增量同步到 VPS 的 `/var/www/ldtiger.com/`。

### 需在 GitHub 仓库配置的 Secrets
在 `Settings → Secrets and variables → Actions` 中添加：
- `VPS_HOST`：腾讯云服务器公网 IP
- `VPS_USER`：SSH 登录用户名（如 `root`）
- `VPS_SSH_KEY`：SSH 私钥内容（对应公钥需提前写入服务器 `~/.ssh/authorized_keys`）
- `VPS_PORT`：可选，默认 `22`

### 已保护的线上文件（不会被 `--delete` 覆盖）
- `tmirror.p12`（每 3 个月自动续签的证书）
- `pages/`、`blog/`、`assets/`（原 VuePress 101 篇算法与智力题专栏）
- `subtitle_*`、`studfinder_*`、`snapid_*`、`shrinkkit_*`、`mirror_*`（线上已有的其余 App 合规页）
