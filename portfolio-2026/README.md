# Zefeng Chen · 个人作品集 2026

个人网站源码位于 `portfolio-2026/`。首页为纵向单页，项目采用独立可分享 URL。

## 本地运行

**立即查看已构建版本**（只需 Python 3）：

```sh
cd portfolio-2026
python3 -m http.server 5173 --directory dist --bind 127.0.0.1
```

打开 `http://127.0.0.1:5173/`。如需修改源码并重新构建，需要 Node.js 22：

```sh
cd portfolio-2026
npm ci
npm run dev
```

开发服务器地址为 `http://localhost:5173/`。运行 `npm run build` 生成 `dist/`，`npm run preview` 检查构建产物。推送到仓库 `main` 分支时，GitHub Actions 会使用 `SITE_BASE=/` 构建，并发布到 `gh-pages` 分支根目录；`public/CNAME` 会复制到发布根目录，供 `www.zefengchen.work` 使用。完成 GitHub Pages 域名设置与 DNS 解析后，新网址为 `https://www.zefengchen.work/`。

## 内容维护

- 个人简介与页面结构：`src/main.js`
- 项目、教育、经历与技能：`src/data.js`
- 视觉样式：`src/style.css`
- 示意图与校徽：`public/assets/`
- 项目详情 HTML：由 `scripts/generate-pages.js` 从同一项目数据生成。

`src/data.js` 中每个项目只有一条记录，主页卡片和详情页均读取它。前三个 AI 项目与部分补充项目的封面是 CSS 概念示意；研究项目的 SVG 是重绘示意，并非真实截图或真实数据。请在获得可公开素材后替换封面，并核对项目叙述。

安克创新标识来自 [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Anker_Innovations_logo.svg)（页面注明原始来源为安克创新官网）；vivo 标识来自 [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vivo_(China)_logo.svg)。

## 待补充

- AI PM Coach、Global Growth Copilot、AI 屏幕阅读器的脱敏真实界面截图或演示链接。
- 英文项目详情长文的人工审校译文；当前英文模式明确保留中文原文，避免不准确的专业翻译。
- 如需上线，请确认企业项目公开范围与电话公开设置。电话目前显示在首页。
