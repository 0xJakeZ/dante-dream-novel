# Dante Dream Novel

一个独立项目：把 Dante 的 `Divine Comedy` 按 canto 小说化改写。

## Direction

目标不是逐字翻译，而是做成第一人称奇异旅行小说：

- 一歌一集
- 人物按重要性分层
- 重要人物用 Dante 的亲历口吻介绍
- 次要人物只做括号说明和外部链接
- 主线正文少解释，多现场感
- 保留 Dante / Virgil / Beatrice 等原名，不把名字全部中文化

## Run

```bash
cd "02 Projects/dante-dream-novel"
python3 -m http.server 4174
```

Open:

```text
http://localhost:4174
```

## Publish

This project is ready for GitHub Pages through the workflow in:

```text
.github/workflows/pages.yml
```

One-time setup:

```bash
gh auth login
git init
git branch -M main
git add .
git commit -m "Publish Dante Dream Novel"
gh repo create dante-dream-novel --public --source=. --remote=origin --push
```

Then open the repository on GitHub, go to **Settings → Pages**, and choose **GitHub Actions** as the source if it is not already selected. The live URL will appear on the workflow run and in the Pages settings.

## Content

Main content lives in:

```text
content/episodes.json
```

Current prototype:

- `Inferno · Canto I`
- `Inferno · Canto II`

## Source Policy

Use public-domain source text as the base, such as Longfellow. The Chinese novelized text should be original adaptation, not a close translation of a modern copyrighted edition.
