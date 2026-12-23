# GitHub 中文汉化器 · 网页版

把 GitHub 界面翻译成简体中文的免费开源网页应用。基于 [setube/github-chinese](https://github.com/setube/github-chinese)（MIT License）的简体中文语言包构建，内置 **21,838 条**英中词条，全部在浏览器本地运行，不上传任何数据。

## 功能

- **书签一键汉化**：将首页蓝色按钮拖到书签栏，打开 `github.com` 后点击即汉化，再点恢复英文（内置 500 条核心高频词条，无需安装扩展）。
- **油猴脚本完整汉化**：下载 `github-chinese.user.js`，用 Tampermonkey 等脚本管理器导入，覆盖全站 21,000+ 词条并自动处理动态加载内容。
- **离线词典查询**：支持英文 / 中文双向搜索，点击结果复制译文。
- **PWA 可安装**：支持「添加到主屏幕 / 安装应用」，离线可用。

## 在线使用

开启 GitHub Pages 后访问：`https://houhouhuo1234.github.io/github-chinese-web/`

本地直接双击 `index.html` 也可运行（无需服务器）。

## 开启 GitHub Pages

1. 打开本仓库 → **Settings** → **Pages**；
2. **Build and deployment → Source** 选择 **GitHub Actions**（或 **Deploy from a branch** 并选择 `main` / `/ (root)`）；
3. 保存后等待约 1 分钟即可通过上面的链接访问。

## 文件说明

| 文件 | 用途 |
|---|---|
| `index.html` / `styles.css` / `app.js` | 网页界面与交互 |
| `dictionary.js` | 全量简体中文词典（21,838 条） |
| `bookmarklet.js` / `bookmarklet.txt` | 书签一键汉化脚本（500 条核心词条） |
| `github-chinese.user.js` | 完整版 Tampermonkey 油猴脚本 |
| `manifest.json` / `sw.js` / `icon-*.png` | PWA 安装与离线缓存 |

## 许可与署名

本项目以 MIT License 开源。词典数据来源：[setube/github-chinese](https://github.com/setube/github-chinese)（MIT，© 2026 github-chinese contributors），已保留上游版权与许可声明。仅汉化界面文案，不修改代码、README、Issue 与评论内容；请遵守 GitHub 服务条款与相关版权规定。
