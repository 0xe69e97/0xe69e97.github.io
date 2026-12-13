# 离殊的书房 · Personal Blog

基于 **Astro 5 + Tailwind CSS** 构建的个人长文阅读与知识沉淀空间，采用 **Whimsical Playground** 视觉体系，专为桌面端、iPad 与 iPhone（含 Apple Books 风格阅读外观面板与 PWA 离线缓存）深度打磨。

- 在线地址：<https://0xe69e97.github.io/>
- RSS 订阅：<https://0xe69e97.github.io/rss.xml>

## 本地开发

```bash
npm install
npm run dev
```

## 构建与校验

```bash
npm run check
npm run build
npm run preview
```

## 写作与发布

文章存放于 `src/content/posts/*.md`，配图位于 `public/images/posts/<slug>/`。推送至 `main` 分支后，GitHub Actions 会自动构建并部署至 GitHub Pages。
