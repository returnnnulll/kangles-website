# 康歌莱斯官网重构版

基于 tiemeeting.com 现有内容重构的官方宣传与服务网站，数据驱动架构，一套代码适配 PC / Pad / 手机三端，并预留未来小程序复用能力。

## 项目结构

```
newsite/
├── index.html              # 单页入口（Hash 路由）
├── css/
│   ├── tokens.css          # 设计令牌（色彩/间距/字体/阴影）
│   ├── base.css            # 基础重置与工具类
│   ├── components.css      # 组件样式（按钮/卡片/导航/Hero/页脚等）
│   └── responsive.css      # 响应式断点（4 档）
├── js/
│   ├── data.js             # ★ 数据层：全部文字、链接、图片映射
│   ├── icons.js            # ★ 内联 SVG 图标库
│   └── app.js              # 渲染逻辑与路由
├── assets/images/          # 本地化图片素材（来自原站）
├── 图片优化方案.md         # 图片诊断与优化建议
└── README.md
```

## 设计系统

- **品牌色**：深蓝 `#0a1f44` ~ `#2563c4`，青色点缀 `#0ea5b7`
- **风格**：学术、专业、可信赖的 B2B 气质；大留白、精致排版、克制动效
- **字体**：PingFang SC / 微软雅黑系统字体栈
- **圆角/阴影**：16–32px 圆角，柔和分层阴影
- **动效**：滚动渐显（IntersectionObserver）、卡片悬浮、平滑滚动

## 页面与路由

采用 Hash 路由，7 个页面：

| 路由 | 页面 | 说明 |
|---|---|---|
| `#/home` | 首页 | Hero + 12 系统 + 7 会务 + 案例 + 资讯 |
| `#/services` | 系统服务 | 12 个 SaaS 模块完整卡片 |
| `#/events` | 会务服务 | 7 大会务服务类别 |
| `#/cases` | 客户案例 | 海报画廊 + 会议微站 + 合作伙伴墙，支持筛选 |
| `#/conferences` | 会议列表 | 按 2022–2025 年份筛选 |
| `#/news` | 资讯中心 | 83 篇文章，按 4 分类筛选 + 加载更多 |
| `#/about` | 关于我们 | 公司介绍 + 服务亮点 + 联系方式 + 二维码 |

所有外链（文章、会议微站）指向原站对应真实 URL。

## 多端适配

| 断点 | 设备 | 布局 |
|---|---|---|
| ≥1400px | 大屏桌面 | 1320px 容器，4 列网格 |
| 992–1199px | 平板横屏 | 3 列网格 |
| 768–991px | 平板竖屏 | 汉堡菜单，2 列网格 |
| <768px | 手机 | 单列，精简 Logo，触摸优化，底部弹窗 |

已通过 Chrome 无头浏览器在 1440px / 820px / 390px 三种视口实测验证。

## 未来小程序复用方案

本项目采用**数据层与视图层分离**设计，为小程序迁移做好准备：

1. **数据层可直接复用**：`js/data.js` 中的 `window.SITE_DATA` 是纯 JSON 对象，包含公司信息、导航、12 个系统、7 类会务、83 篇文章、117 个案例、13 个直播入口。小程序可直接 `require` 或转换为 JS Module 使用。

2. **图标层可复用**：`js/icons.js` 的 SVG path 可转换为小程序的 iconfont 或组件。

3. **迁移建议**：
   - 小程序用 WXML/WXSS 重写视图层，直接读取同一份数据
   - 页面结构可 1:1 映射：首页 / 服务 / 案例 / 资讯 / 关于 对应 5 个 tabBar 页面
   - 数据可上传到云数据库，实现后台可配置（需接入云服务）
   - 外链文章在小程序中需改为 `web-view` 或原生详情页

4. **图片素材**：`assets/images/` 可直接上传至小程序云存储或 CDN。

## 本地预览

```bash
cd newsite
python3 -m http.server 8765
# 浏览器打开 http://localhost:8765/
```

## 数据来源

全部文字、图片、链接均来自 https://www.tiemeeting.com 现有内容，未虚构任何信息。统计数字（12+ 系统、100+ 会议、7 类服务）基于实际抓取的栏目数量与案例数量。


## Motion Spec

- **入场序列**：Hero 五个元素按 `data-enter` 错峰 90ms 依次浮现（700ms，cubic-bezier(.16,1,.3,1)）
- **滚动触发**：IntersectionObserver 驱动 `[data-reveal]`，仅动 opacity 与 translateY，带 80/160/240/320ms 错峰
- **悬停反馈**：导航下划线扫过、服务行缩进、箭头浮现、案例图缩放、资讯行位移
- **降级**：`@media (prefers-reduced-motion: reduce)` 与 `no-preference` 双重保护，关闭动效时内容默认可见

## QA 自检结果

| 关卡 | 结果 |
|---|---|
| 定调说明 | ✅ 受众/方向/字体/配色/记忆点明确 |
| 展示字 + 正文字 | ✅ Noto Serif SC + Playfair Display / Noto Sans SC |
| 对比度实测 | ✅ 正文、弱化文字、印章红、按钮全部 ≥4.5:1 |
| 入场序列 | ✅ 5 组错峰 90ms |
| 动效降级 | ✅ 已验证 |
| 氛围层 | ✅ 纸张噪点 + 斜体装饰字 + 几何圆环 + 规则线 |
| 状态覆盖 | ✅ 默认/悬停/聚焦/按下，键盘可达 |
| 1440 / 820 / 390px | ✅ 三视口零横向溢出、唯一 h1、零 JS 错误 |
| 反 AI 味检查表 | ✅ 12 项全部通过，0 未修复命中 |

---

## GitHub Pages 部署指南

本站是纯静态站点，**全部资源使用相对路径**，路由采用 Hash 模式（`index.html#/home`），无需服务端重写规则，可直接部署到 GitHub Pages 的任意路径。

### 方式 A：仓库设置启用（推荐）

1. 将本目录内容推送到 GitHub 仓库（如 `kangles-website`）
2. 进入仓库 **Settings → Pages**
3. **Build and deployment** 中：
   - Source 选择 `Deploy from a branch`
   - Branch 选择 `main`，目录选择 `/ (root)`
   - 点击 Save
4. 等待 1–2 分钟，访问 `https://<用户名>.github.io/<仓库名>/`

### 方式 B：GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: '.'
      - id: deployment
        uses: actions/deploy-pages@v4
```

然后在 Settings → Pages 中把 Source 改为 `GitHub Actions`。

### 自定义域名（可选）

在仓库根目录创建 `CNAME` 文件，内容为你的域名（如 `www.example.com`），并在 DNS 设置 CNAME 指向 `<用户名>.github.io`。

### 注意事项

- 若仓库名为 `<用户名>.github.io`，访问地址是 `https://<用户名>.github.io/`（根路径）
- 若用项目仓库，地址带仓库名子路径——本站的相对路径设计已兼容
- 字体通过 Google Fonts CDN 加载，国内访问可能较慢，可按需替换为本地字体
