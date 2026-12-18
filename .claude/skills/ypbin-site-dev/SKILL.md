---
name: ypbin-site-dev
description: ypbin-site 文档站点开发。新增/更新 VitePress 页面、配置参考、导航或排查构建/内容门禁时使用。
---

# ypbin-site-dev — 文档站点规范

`ypbin-site` 是基于 VitePress 的统一技术门户，覆盖 `ypbin-starter`、`ypbin-admin`（主推微服务 `main`，另含单体 `boot`）与 `ypbin-admin-ui`。开发/审计文档时按下面的判断性约束执行。

## 内容准确性与定位（人工判断）

- 文档即契约：模块列表、配置项（`ypbin.*`）、API 路径与入参出参必须和实际代码一致。不要补写未实现的功能或过期旧配置；不确定就去读源码或生成脚本，不要写死可能漂移的数量（如 starter 模块数）——写"见模块索引/生成物"或让文档由源码生成。
- 写 admin 时明确部署形态：微服务 `main`（网关 + auth/system/ai/... 服务，`IdentityContext` + Feign）与单体 `boot`（`UserContext` + Sa-Token）不混写。
- 新页面必须在 `docs/.vitepress/config.ts` 配好 nav/sidebar，不留悬空页；路由文件名用小写中划线。
- 中英文/数字之间留半角空格；代码块尽量标注语言（目录树等纯文本用 `text`）。

## 已由门禁强制

`scripts/check-content.mjs` 会拦截参考项目品牌词（`blade`、`continew`）、`TODO`/`FIXME`/`待补充`/`敬请期待`、未经证实的 SLA/规模/截图声明，以及站内死链。配置生成、截图清单、类型与构建由下面的命令检查；路由命名、排版与契约准确性仍需人工判断：

```bash
pnpm check   # docs:config + screenshots:validate + typecheck + check:content + build
```

配置参考由 `scripts/generate-config-docs.mjs` 从源码元数据生成，不手改生成区。截图清单改动跑 `pnpm screenshots:validate`。提交前必须让 `pnpm check` 全绿；只跑单个子命令不足以证明全站通过。
