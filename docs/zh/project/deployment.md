# 网站开发与部署

指南在开发服务器的根路径能打开，发到子路径后仍可能丢截图或切错语言。编辑时用开发服务器，交付前按 Pages 的子路径构建，再打开静态预览。发布目标是 [GitHub Pages](https://openenvision.org/GameMap/)，提供 HTML、CSS、JavaScript、媒体和浏览器端搜索索引。部署时还可以开启 Supabase 直连社区功能。

## 本地开发

使用 Node.js 22.22 或更新版本：

```sh
npm ci
npm run dev
```

`npm run dev` 会生成派生目录文件、准备静态路由清单、监听源文件变更，并启动本地 React Router 开发服务器。

打开 React Router 输出的 URL。主要路由包括：

- `/` — 概览与精选游戏示例。
- `/resources/` — 可搜索、可筛选的资源及浏览器本地收藏。
- `/examples/` — 附有创作者证据和项目源码的可玩游戏。
- `/agents/` — 编码智能体、MCP 桥接与游戏开发技能工具包。
- `/testing/` — 项目、环境、资产及动作数据参考资料。
- `/papers/` — 按研究主题组织的论文。
- `/research/` — 仓库条目及其来源和核查记录。

应用位于 `website/app/`。结构化目录数据位于 `data/segments/` 和 `website/src/data/`；公共源资产保留在 `website/public/` 中。

## 归档指南与静态路由清单

`docs/` 下的 Markdown 指南（包括 `docs/reference/catalog.md` 和 `docs/zh/`）保留在代码仓库中，并由 `npm run check:docs` 校验，但公共网站不再渲染 `/docs/` 页面。

`scripts/build/prepare-content.mjs` 会根据类型化目录注册表在 `website/.content/routes.json` 中写入可丢弃的路由清单，供 React Router 将全部公开中英文页面预渲染到 `dist/`。

每个公开目录页都以完整静态 HTML 发布，搭配按需加载的 JSON 索引（`/resources/catalog.json`、`/examples/catalog.json`、`/papers/catalog.json`、`/research/catalog.json`）与浏览器端搜索索引（`search-quick-index.json`、`search-index.json`）；生产环境没有 `/api/search` 服务器。

## 构建与验证

```sh
node scripts/build/generate.mjs
npm run check
npm run build
npm run check:build
```

- `generate.mjs` 同步资源目录及可下载的编辑文件，不会覆盖 README。
- `npm run check` 验证源数据、公共源媒体、双语译文与代码格式，不需要构建产物。
- `npm run build` 准备文档、检查 TypeScript、预渲染路由，并组装静态 `dist/` 目录。
- `npm run check:build` 检查部署后的文档和媒体、每篇渲染文章、内部链接和资产、静态搜索索引，以及真正的 404 页面。

要在本地复现 GitHub Pages 子路径：

```sh
PAGES_BASE_PATH=/GameMap/ npm run build
npm run check:build
npm run preview
```

预览命令从构建后的网站读取基础路径，并输出正确的 URL。它只提供静态文件，不带 SPA 回退，比开发服务器更接近 GitHub Pages。

在预览里直接打开改过的文章地址，刷新一次，切换语言，再点正文里的本地资源或章节链接。如果只在静态预览出错，先查链接是否从站点根路径开始，或重复拼了 `/GameMap/`。如果从首页能点进去、直接刷新却打不开，到 `dist/` 查对应的文章目录和索引文件是否生成。

## Supabase 直连社区模式

GameMap 支持通过 Supabase Cloud 在静态站点中直接启用零服务器社区互动（邮箱、Google、GitHub 与 Hugging Face 登录、评分、评论、举报、截图投稿与浏览器端审核）。

- 运行 `npm run community:direct-sql -- --admin-email you@example.com --with-games --out .build/setup.sql` 可生成单份幂等 SQL 脚本，整合独立的 `supabase/direct-mode/schema.sql` 底座、`supabase/direct-mode/enable-supabase-direct.sql`、管理员赋权以及目录游戏同步。若目标实例已应用过旧版 `0001` 至 `0031` 迁移，可传入 `--upgrade-only`。
- 本地构建可参考 `.env.example` 设置 `VITE_GAMEMAP_COMMUNITY=1`、`VITE_GAMEMAP_COMMUNITY_MODE=supabase-direct`、`VITE_SUPABASE_URL` 与 `VITE_SUPABASE_PUBLISHABLE_KEY`，或在 GitHub Actions 仓库变量中配置 `GAMEMAP_SUPABASE_URL` 和 `GAMEMAP_SUPABASE_PUBLISHABLE_KEY`。未配置这两个变量时，Pages 工作流会发布纯静态构建。
- **第三方 OAuth 登录配置（Google / GitHub / Hugging Face）：** 在 Supabase **Authentication → URL Configuration** 将 `https://<你的域名>/GameMap/account/` 加入 **Redirect URLs**，并在各平台 OAuth 应用中将回调地址设为 `https://<project-ref>.supabase.co/auth/v1/callback`：
  - **Google 与 GitHub**：直接在 Supabase **Authentication → Sign In / Providers** 开启对应内置提供商，站点会通过 `/auth/v1/settings` 自动识别启用。
  - **Hugging Face**：在 Supabase Auth 新增 **Custom OIDC** 提供商，标识符填写 `custom:huggingface`，Issuer URL 填写 `https://huggingface.co`，Scope 填写 `openid profile email`。执行新版 `enable-supabase-direct.sql` 后，站点会通过 `community_direct_oauth_providers()` 自动识别；也可在 GitHub Actions 变量中设置可选的 `GAMEMAP_SUPABASE_HUGGINGFACE_PROVIDER=custom:huggingface`。

## GitHub Pages 设置

仓库管理员、维护者，或拥有 Pages 管理权限的自定义角色必须：

1. 打开 **设置 → Pages** ，在 **构建与部署 → 来源** 下选择 **GitHub Actions** 。
2. 启用 Actions，并在 `github-pages` 环境中允许从 `main` 部署。
3. 推送或合并到 `main`，或在 `main` 上选择 **Actions → Deploy GameMap to GitHub Pages → 运行工作流** 。

只有启用 Pages 且部署成功后，该 URL 才会提供此网站。绝不能在公共资产中包含凭据或私有数据。

## 部署工作流

- `.github/workflows/catalog.yml` 在拉取请求上验证生成内容、运行 `npm run check` 与直连模式 SQL 生成器、以 `/GameMap/` 基础路径构建并运行 `npm run check:build`。它不会发布。
- `.github/workflows/deploy-pages.yml` 在 `main` 上执行校验并构建（配置仓库变量时自动启用 Supabase 直连社区模式），仅上传 `dist/`，并使用官方、固定到 SHA 的 Pages actions 发布。Pages/OIDC 写权限仅限部署作业。
- 发布构建从 Pages 元数据设置 `PAGES_BASE_PATH`。React Router 使用相同的 basename；构建收尾步骤会展平预渲染路由，避免发布目录嵌套在第二层 `GameMap/` 下。
- 所有应用和文档路由都会预渲染。初始路由发现信息已嵌入，因此客户端导航从不依赖服务端路由清单 API。未知路径会收到真正的 404 页面。

源代码、锁文件、编辑文件和原始媒体保留在版本控制中。构建产物、暂存文档副本和图片、缓存及本地机密均被忽略；参见[版本控制策略](../contributing.md#what-belongs-in-git)。

网站内含本地 Inter 字体。上游依赖与字体的许可证文本收集在构建生成的 `THIRD-PARTY-NOTICES.txt` 文件中。外部创作者演示、项目页面和源码仓库仍需互联网访问。

有关仓库设置与故障排查，请参阅[官方 GitHub Pages 工作流指南](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
