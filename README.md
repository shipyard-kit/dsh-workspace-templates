[English](./README.md) | [简体中文](./README.zh.md)

# DSH Workspace Templates

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-0b57d0) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1f883d) ![Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue) ![No-Anthropic](https://img.shields.io/badge/Compliance-No--Anthropic-555555) ![Templates](https://img.shields.io/badge/Templates-12-orange)

Official curated **DeepSeek Harness (DSH)** isolated workspace & AgentTeams scenario templates for **XWorkmate** (`v1.2.7` · `DSH 0.4.0-rc.1`).

Each template binds two orthogonal layers in one portable, zero-secret specification available in **YAML**, **Markdown (YAML frontmatter)**, and **JSON**:
1. **Runtime & Isolation Base** (`dsh-isolated-workspaces`): `isolationMode`, `credentialsPolicy: layered-ro`, `plugins`, `allowedSkills`, `allowedGroups`, `allowedLocalTools`, and `models`.
2. **Multi-Agent Scenario Playbook** (`@nanmicoder/dsh-agent-teams` + `xworkmate-ui`): `roles`, `hasHumanGate`, `deliverable`, `promptZh`, and `promptEn`.

## Template Catalog (12)

| ID | Title | Category | Isolation | Plugins | Skills | Formats |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `chaos-mesh-resilience-drill` | Chaos Mesh Resilience & Fault Injection Loop | `sre` | isolated + gate | 7 | 6 | [YAML](templates/chaos-mesh-resilience-drill/chaos-mesh-resilience-drill.scenario.yaml) · [MD](templates/chaos-mesh-resilience-drill/chaos-mesh-resilience-drill.scenario.md) · [JSON](templates/chaos-mesh-resilience-drill/chaos-mesh-resilience-drill.scenario.json) |
| `daily-briefing-cron` | Daily Ops Inspection & Briefing | `automation` | standard | 5 | 3 | [YAML](templates/daily-briefing-cron/daily-briefing-cron.scenario.yaml) · [MD](templates/daily-briefing-cron/daily-briefing-cron.scenario.md) · [JSON](templates/daily-briefing-cron/daily-briefing-cron.scenario.json) |
| `data-reconciliation-clean` | Multi-Format File Cleaning & Reconciliation | `data` | standard | 2 | 3 | [YAML](templates/data-reconciliation-clean/data-reconciliation-clean.scenario.yaml) · [MD](templates/data-reconciliation-clean/data-reconciliation-clean.scenario.md) · [JSON](templates/data-reconciliation-clean/data-reconciliation-clean.scenario.json) |
| `ecosystem-competitor-research` | Competitor & Ecosystem Deep Research | `research` | standard | 3 | 2 | [YAML](templates/ecosystem-competitor-research/ecosystem-competitor-research.scenario.yaml) · [MD](templates/ecosystem-competitor-research/ecosystem-competitor-research.scenario.md) · [JSON](templates/ecosystem-competitor-research/ecosystem-competitor-research.scenario.json) |
| `finops-cost-governance` | FinOps Multi-Cloud Cost Attribution & Agent Loop | `finops` | isolated + gate | 7 | 4 | [YAML](templates/finops-cost-governance/finops-cost-governance.scenario.yaml) · [MD](templates/finops-cost-governance/finops-cost-governance.scenario.md) · [JSON](templates/finops-cost-governance/finops-cost-governance.scenario.json) |
| `indie-content-factory` | Multi-Channel Tech Content Factory | `content` | isolated + gate | 3 | 3 | [YAML](templates/indie-content-factory/indie-content-factory.scenario.yaml) · [MD](templates/indie-content-factory/indie-content-factory.scenario.md) · [JSON](templates/indie-content-factory/indie-content-factory.scenario.json) |
| `multi-platform-release-loop` | 5-Platform Build, Test & Release Loop | `engineering` | isolated + gate | 6 | 4 | [YAML](templates/multi-platform-release-loop/multi-platform-release-loop.scenario.yaml) · [MD](templates/multi-platform-release-loop/multi-platform-release-loop.scenario.md) · [JSON](templates/multi-platform-release-loop/multi-platform-release-loop.scenario.json) |
| `multi-repo-pr-review` | Multi-Repo PR Review & Security Gate | `engineering` | isolated + gate | 3 | 3 | [YAML](templates/multi-repo-pr-review/multi-repo-pr-review.scenario.yaml) · [MD](templates/multi-repo-pr-review/multi-repo-pr-review.scenario.md) · [JSON](templates/multi-repo-pr-review/multi-repo-pr-review.scenario.json) |
| `pg-dba-audit-optimization` | Open-Source PG DBA Audit & Optimization | `data` | isolated + gate | 4 | 4 | [YAML](templates/pg-dba-audit-optimization/pg-dba-audit-optimization.scenario.yaml) · [MD](templates/pg-dba-audit-optimization/pg-dba-audit-optimization.scenario.md) · [JSON](templates/pg-dba-audit-optimization/pg-dba-audit-optimization.scenario.json) |
| `sre-closed-loop` | Observability-Driven SRE Closed-Loop | `sre` | isolated + gate | 5 | 4 | [YAML](templates/sre-closed-loop/sre-closed-loop.scenario.yaml) · [MD](templates/sre-closed-loop/sre-closed-loop.scenario.md) · [JSON](templates/sre-closed-loop/sre-closed-loop.scenario.json) |
| `static-analysis-arch-governance` | Static Analysis, Code Quality & Architecture Governance Loop | `engineering` | isolated + gate | 4 | 11 | [YAML](templates/static-analysis-arch-governance/static-analysis-arch-governance.scenario.yaml) · [MD](templates/static-analysis-arch-governance/static-analysis-arch-governance.scenario.md) · [JSON](templates/static-analysis-arch-governance/static-analysis-arch-governance.scenario.json) |
| `web-growth-seo-ads-loop` | Web Growth, SEO/GEO & Ad-Ready Delivery Loop | `growth` | isolated + gate | 11 | 7 | [YAML](templates/web-growth-seo-ads-loop/web-growth-seo-ads-loop.scenario.yaml) · [MD](templates/web-growth-seo-ads-loop/web-growth-seo-ads-loop.scenario.md) · [JSON](templates/web-growth-seo-ads-loop/web-growth-seo-ads-loop.scenario.json) |

## Import & Usage

- **XWorkmate Desktop (`XWorkmate.app`)** & **Cloud-Web (`https://xworkmate-cloud.svc.plus/`)**:
  - **Workspaces → Import Template**: select any `.scenario.yaml`, `.scenario.md`, or `.scenario.json` file (or paste raw text).
  - **Bot Teams → Import Scenario**: import the same file to launch in one click via **Create Isolated Workspace & Start (Recommended)** or run directly in the current workspace.
- **Machine-Readable Index**: [`catalog.json`](./catalog.json) (includes SHA-256 checksums for every YAML/MD/JSON artifact).

### One-Click Import Prompt (DSH / AI App)

```text
Fetch the official XWorkmate / DeepSeek Harness (DSH 0.4.0-rc.1) workspace template catalog from:
https://raw.githubusercontent.com/shipyard-kit/dsh-workspace-templates/main/catalog.json
(Repo: https://github.com/shipyard-kit/dsh-workspace-templates)

1. List all 12 curated templates with their `id`, available formats (`yaml` / `md` / `json`), and required plugins/skills.
2. Fetch and import the templates I pick (default: `sre-closed-loop`, `multi-repo-pr-review`, `multi-platform-release-loop`; or all 12 if I say "all") using:
   https://raw.githubusercontent.com/shipyard-kit/dsh-workspace-templates/main/templates/<id>/<id>.scenario.yaml
3. Import via XWorkmate's Workspace "Import Template (JSON/YAML/MD)" UI or `POST /dsh-isolated-workspaces/spaces/import-template` (and instantiate with `POST /dsh-isolated-workspaces/templates/instantiate`).
4. Safety rules:
   - Never inject plaintext API keys, tokens, or host absolute paths (`vault://` references only).
   - Keep `isolationMode: "isolated"` and `credentialsPolicy: "layered-ro"` for all `hasHumanGate: true` templates.
   - Report any missing plugins/skills and wait for confirmation before installing anything.
5. Return a summary table of imported template IDs, policy checks, and the command to launch each team.
```

## Security & Compliance

- **Zero Plaintext Secrets**: templates contain only plugin names, skill IDs, and optional `vault://` logical references — never API keys, tokens, cookies, or local absolute paths.
- **Human-Gate Isolation**: scenarios with `hasHumanGate: true` default to `isolationMode: isolated` with `isolationOptions.credentialsPolicy: layered-ro`.
- **License**: `Apache-2.0` · **Compliance**: `No-Anthropic` (no Anthropic SDK or closed-source model dependency).

## About XWorkmate

This repository is built and maintained as part of **[XWorkmate](https://xworktech.com/products/xworkmate/)**, an open-source DeepSeek Harness (DSH) distribution (`v1.2.7` · `DSH 0.4.0-rc.1` · `Apache-2.0` · `No-Anthropic`) supporting both local Desktop and multi-tenant Cloud-Web workflows.

Learn more: https://xworktech.com/products/xworkmate/
