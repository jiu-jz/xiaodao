# 小岛 · 可安装到桌面的小手机（GitHub Pages 部署）

一个离线单文件的「小手机」网页应用：黑白 + 低饱和马卡龙配色，含 人间游 / 乌托邦 / 毛茸茸 / TA 的手机 / 世界书 / 日记 / 日历 / 游戏场 / 设置，支持深色模式、密码锁、离线主动消息。

## 目录内容
- `index.html` — 应用本体（资源全部内嵌，离线可用）
- `manifest.json` — PWA 清单（名称「小岛」、图标、全屏、竖屏）
- `sw.js` — Service Worker（预缓存 + 离线）
- `icon-192.png` / `icon-512.png` — 桌面图标（any）
- `icon-maskable-192.png` / `icon-maskable-512.png` — 自适应图标（maskable）
- `apple-touch-icon.png` — iOS 添加到主屏图标

## 部署到 GitHub Pages
1. 新建仓库，把本目录**所有文件**上传到仓库根目录。
2. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main` / 目录 `/ (root)`，保存。
3. 等待构建，得到访问地址：`https://<用户名>.github.io/<仓库名>/`。
4. **必须用 https**（PWA 安装要求安全上下文，GitHub Pages 默认 https）。

## 安装到桌面 / 主屏
- 电脑 Chrome/Edge：打开地址 → 地址栏右侧「安装」图标，或菜单 → 投放/安装应用 → 安装。装完是独立窗口、全屏运行。
- 安卓 Chrome：打开 → 菜单 → 「添加到主屏幕 / 安装应用」。
- iPhone Safari：打开 → 分享 → 「添加到主屏幕」。
- 装好后桌面图标为「小岛」，点开即全屏运行，断网也能用。

## 说明
- 这是离线预览版：桌面 / 锁屏 / 密码 / 小组件 / 四 tab / 毛茸茸 / TA 的手机 / 游戏 / 论坛式交互都是真的；好感度、主动消息、朋友圈、宠物演化等用的是本地示例逻辑，正式版接模型后由对话驱动。
- 初始密码 2222，可在「设置 · 安全」修改或关闭。
