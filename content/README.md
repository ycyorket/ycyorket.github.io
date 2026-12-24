# 扼浅的个人志

在 `content/ai/`、`content/science/` 或 `content/travel/` 中新增 Markdown 文件，用小写字母、数字和短横线命名。文件名决定文章地址。仓库公开，只提交已确认可以公开的内容。草稿请留在仓库之外。

```yaml
---
title: "文章标题"
date: "2026-12-22"
summary: "一句话摘要"
published: true
---
```

在第二行分隔线之后写正文。使用 Node.js 24，运行 `npm install` 和 `npm run build`，产物位于 `dist/`。首页模板在仓库根目录的 `index.html`，构建时自动生成文章列表。保留旧站及原博客路径。
