[English](./README.md) | [简体中文](./README.zh.md)

# DSH Workspace Templates（工作空间与 AgentTeams 场景模板库）

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-0b57d0) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1f883d) ![Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue) ![No-Anthropic](https://img.shields.io/badge/Compliance-No--Anthropic-555555) ![Templates](https://img.shields.io/badge/Templates-12-orange)

**XWorkmate**（开源 DeepSeek Harness 发行版 `v1.2.7` · `DSH 0.4.0-rc.1`）官方维护的 **12 套 DSH 隔离工作空间与 AgentTeams 场景模板**独立仓库。

每套模板以单一真源同时提供 **YAML**、**Markdown（含 YAML Frontmatter）** 和 **JSON** 三种无损互通格式，清晰解耦为两层：
1. **运行与隔离底座**（`dsh-isolated-workspaces`）：`isolationMode`、`credentialsPolicy: layered-ro`、`plugins`、`allowedSkills`、`allowedGroups`、`allowedLocalTools` 与 `models`。
2. **多 Agent 协作剧本**（`@nanmicoder/dsh-agent-teams` + `xworkmate-ui`）：`roles`、`hasHumanGate`、`deliverable`、`promptZh` 与 `promptEn`。

## 模板目录（12 套）

| ID | 名称 | 分类 | 隔离策略 | 插件数 | 技能数 | 格式下载 |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `chaos-mesh-resilience-drill` | Chaos Mesh 混沌工程与韧性自愈闭环 | `sre` | isolated + 人工门禁 | 7 | 6 | [YAML](templates/chaos-mesh-resilience-drill/chaos-mesh-resilience-drill.scenario.yaml) · [MD](templates/chaos-mesh-resilience-drill/chaos-mesh-resilience-drill.scenario.md) · [JSON](templates/chaos-mesh-resilience-drill/chaos-mesh-resilience-drill.scenario.json) |
| `daily-briefing-cron` | 每日值守巡检 & 晨报生成 | `automation` | standard | 5 | 3 | [YAML](templates/daily-briefing-cron/daily-briefing-cron.scenario.yaml) · [MD](templates/daily-briefing-cron/daily-briefing-cron.scenario.md) · [JSON](templates/daily-briefing-cron/daily-briefing-cron.scenario.json) |
| `data-reconciliation-clean` | 多格式文件清洗 & 账单/日志对账 | `data` | standard | 2 | 3 | [YAML](templates/data-reconciliation-clean/data-reconciliation-clean.scenario.yaml) · [MD](templates/data-reconciliation-clean/data-reconciliation-clean.scenario.md) · [JSON](templates/data-reconciliation-clean/data-reconciliation-clean.scenario.json) |
| `ecosystem-competitor-research` | 竞品与开源生态深度调研 | `research` | standard | 3 | 2 | [YAML](templates/ecosystem-competitor-research/ecosystem-competitor-research.scenario.yaml) · [MD](templates/ecosystem-competitor-research/ecosystem-competitor-research.scenario.md) · [JSON](templates/ecosystem-competitor-research/ecosystem-competitor-research.scenario.json) |
| `finops-cost-governance` | FinOps 多云成本归因与协作闭环 | `finops` | isolated + 人工门禁 | 7 | 4 | [YAML](templates/finops-cost-governance/finops-cost-governance.scenario.yaml) · [MD](templates/finops-cost-governance/finops-cost-governance.scenario.md) · [JSON](templates/finops-cost-governance/finops-cost-governance.scenario.json) |
| `indie-content-factory` | 技术内容多端创作工厂 | `content` | isolated + 人工门禁 | 3 | 3 | [YAML](templates/indie-content-factory/indie-content-factory.scenario.yaml) · [MD](templates/indie-content-factory/indie-content-factory.scenario.md) · [JSON](templates/indie-content-factory/indie-content-factory.scenario.json) |
| `multi-platform-release-loop` | 五端协同构建 & 合规发版闭环 | `engineering` | isolated + 人工门禁 | 6 | 4 | [YAML](templates/multi-platform-release-loop/multi-platform-release-loop.scenario.yaml) · [MD](templates/multi-platform-release-loop/multi-platform-release-loop.scenario.md) · [JSON](templates/multi-platform-release-loop/multi-platform-release-loop.scenario.json) |
| `multi-repo-pr-review` | 多仓 PR 联合评审 & 安全门禁 | `engineering` | isolated + 人工门禁 | 3 | 3 | [YAML](templates/multi-repo-pr-review/multi-repo-pr-review.scenario.yaml) · [MD](templates/multi-repo-pr-review/multi-repo-pr-review.scenario.md) · [JSON](templates/multi-repo-pr-review/multi-repo-pr-review.scenario.json) |
| `pg-dba-audit-optimization` | 开源 PG DBA 工具矩阵审计与优化 | `data` | isolated + 人工门禁 | 4 | 4 | [YAML](templates/pg-dba-audit-optimization/pg-dba-audit-optimization.scenario.yaml) · [MD](templates/pg-dba-audit-optimization/pg-dba-audit-optimization.scenario.md) · [JSON](templates/pg-dba-audit-optimization/pg-dba-audit-optimization.scenario.json) |
| `sre-closed-loop` | 观测驱动 SRE 自动闭环 | `sre` | isolated + 人工门禁 | 5 | 4 | [YAML](templates/sre-closed-loop/sre-closed-loop.scenario.yaml) · [MD](templates/sre-closed-loop/sre-closed-loop.scenario.md) · [JSON](templates/sre-closed-loop/sre-closed-loop.scenario.json) |
| `static-analysis-arch-governance` | 静态分析、代码质量与架构约束治理闭环 | `engineering` | isolated + 人工门禁 | 4 | 11 | [YAML](templates/static-analysis-arch-governance/static-analysis-arch-governance.scenario.yaml) · [MD](templates/static-analysis-arch-governance/static-analysis-arch-governance.scenario.md) · [JSON](templates/static-analysis-arch-governance/static-analysis-arch-governance.scenario.json) |
| `web-growth-seo-ads-loop` | 官网增长、SEO/GEO 与投放交付闭环 | `growth` | isolated + 人工门禁 | 11 | 7 | [YAML](templates/web-growth-seo-ads-loop/web-growth-seo-ads-loop.scenario.yaml) · [MD](templates/web-growth-seo-ads-loop/web-growth-seo-ads-loop.scenario.md) · [JSON](templates/web-growth-seo-ads-loop/web-growth-seo-ads-loop.scenario.json) |

## 导入与使用

- **本地 Desktop（`XWorkmate.app`）** 与 **Cloud-Web（`https://xworkmate-cloud.svc.plus/`）**：
  - **工作空间 → 导入模板 JSON/YAML/MD**：选择任意 `.scenario.yaml` / `.scenario.md` / `.scenario.json` 文件（或直接粘贴文本）。
  - **Bot 团队 → 导入场景**：导入同一份模板即可选择「**创建专属隔离工作空间并启动（推荐）**」或「**在当前空间直接运行**」。
- **机器可读索引**：[`catalog.json`](./catalog.json)（含全部 YAML / MD / JSON 文件的 SHA-256 校验值）。

### 一键导入提示词（DSH / AI App）

```text
请从官方模板仓库 https://github.com/shipyard-kit/dsh-workspace-templates 拉取工作空间模板清单：
https://raw.githubusercontent.com/shipyard-kit/dsh-workspace-templates/main/catalog.json

请按以下要求帮我完成 DSH / XWorkmate 工作空间模板导入：
1. 列出全部 12 套模板的 id、格式路径（yaml / md / json）及所需插件与 Skills 依赖。
2. 优先导入我指定的场景（默认推荐：`sre-closed-loop`、`multi-repo-pr-review`、`multi-platform-release-loop`；若我说「全部」，则导入全部 12 套），直接读取对应 `.scenario.yaml`（或 `.scenario.md` / `.scenario.json`）：
   https://raw.githubusercontent.com/shipyard-kit/dsh-workspace-templates/main/templates/<id>/<id>.scenario.yaml
3. 在当前 XWorkmate / DSH 发行版中，通过工作空间「导入模板 JSON/YAML/MD」或 `POST /dsh-isolated-workspaces/spaces/import-template`（实例化用 `POST /dsh-isolated-workspaces/templates/instantiate`）导入并校验模板。
4. 安全约束：
   - 严禁写入任何明文 API Key、Token 或本机绝对路径（凭据仅保留 `vault://` 键名引用）。
   - `hasHumanGate: true` 的场景必须保持 `isolationMode: "isolated"` 与 `credentialsPolicy: "layered-ro"`。
   - 若提示缺少插件或 Skill（如 `@nanmicoder/dsh-agent-teams`、`dsh-connector-owl`），先列出缺失项清单并等待我确认安装，不要自动越权改动宿主配置。
5. 导入完成后回报：已导入模板数、各模板 `id`、安全策略检查结果与下一步一键启动指令。
```

## 安全与合规

- **零明文密钥**：模板内仅包含插件名、Skill ID 及可选的 `vault://` 逻辑引用，严禁任何 API Key、Token、Cookie 或本机绝对路径（`/Users/...`、`/home/...`）。
- **人工门禁默认隔离**：`hasHumanGate: true` 的高危场景默认 `isolationMode: isolated` 且 `credentialsPolicy: layered-ro`。
- **开源协议**：`Apache-2.0` · **合规声明**：`No-Anthropic`（无 Anthropic SDK 或闭源模型强依赖）。

## 关于 XWorkmate

本模板库是开源 DeepSeek Harness 发行版 **[XWorkmate](https://xworktech.com/products/xworkmate/)**（`v1.2.7` · `DSH 0.4.0-rc.1` · `Apache-2.0` · `No-Anthropic`）的官方配套资产，同时支持本地 Desktop 与多租户 Cloud-Web 工作流。

了解更多：https://xworktech.com/products/xworkmate/
