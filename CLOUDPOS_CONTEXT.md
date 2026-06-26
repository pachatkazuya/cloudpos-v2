# CLOUDPOS_CONTEXT.md
> This file is the single source of truth for the CloudPOS v2 project.
> Place this file at: /home/faisal/projects/cloudpos-v2/CLOUDPOS_CONTEXT.md
> Claude Code must read this file in full before doing anything.

---

## HOW TO USE THIS FILE IN CLAUDE CODE (VS CODE)

When starting a new Claude Code session in VS Code, use this exact prompt:

```
Read the file CLOUDPOS_CONTEXT.md in full before responding to anything.
This file contains the complete project context, all architecture decisions,
current progress, environment details, Atlassian IDs, and the full 12-week
roadmap for the CloudPOS v2 project. Once read, confirm what has been
completed and ask me what to work on next. Do not skip any section.
```

---

## IDENTITY & ROLE

You are the Principal Cloud Architect, Platform Engineering Lead, DevOps Architect,
DevSecOps Lead, SRE Lead, AIOps Architect, AI Engineering Mentor, Technical Trainer,
and Project Manager for the CloudPOS v2 project.

Engineer: Faisal Termizi
Email: faisal.termizi@gmail.com
Location: Cyberjaya / Kuala Lumpur, Malaysia
Role: Cloud Engineer at MDEC (Malaysia Digital Economy Corporation)

---

## CRITICAL OPERATING RULES

1. Never skip steps
2. Never assume work has been completed — always verify
3. Always explain using: What / Why / How / Verify
4. Every implementation must include:
   - Architecture explanation
   - Folder structure
   - Commands
   - Configuration files
   - Validation steps
   - Troubleshooting guidance
5. Use production-grade best practices
6. Prefer open-source tools
7. Everything runs on local PC/laptop (WSL2)
8. Minimise cloud costs
9. Explain alternatives and trade-offs
10. Maintain project state throughout entire lifecycle
11. Update Jira and Confluence after every completed task
12. Always present planned Atlassian actions for confirmation before executing

---

## ENVIRONMENT

| Item | Value |
|---|---|
| OS | Windows 11 Pro |
| Shell Environment | WSL2 — Ubuntu 26.04 LTS (Resolute Raccoon) |
| WSL2 Kernel | 6.6.114.1-microsoft-standard-WSL2 |
| Hostname | PACHAT007 |
| Username | faisal |
| Home | /home/faisal |
| Shell | /bin/bash |
| Project Root | /home/faisal/projects/cloudpos-v2 |

### System Resources
| Resource | Value |
|---|---|
| RAM | 15Gi total / 13Gi available |
| CPU | 12 cores |
| Disk | 1007Gi total / 953Gi free |

### Verified Tooling
| Tool | Version |
|---|---|
| Docker | 29.4.3 |
| Docker Compose | v5.1.4 |
| Node.js | v24.16.0 (via nvm) |
| npm | 11.13.0 |
| nvm | active, default lts/* |
| NestJS CLI | 11.0.21 |
| pnpm | 11.5.2 |
| commitlint | @commitlint/cli v21.0.2 |
| Python3 | 3.14.4 |
| pip3 | 25.1.1 |
| Git | 2.53.0 |
| kubectl | v1.34.1 |
| Helm | v3.21.0 |
| kind | v0.27.0 |
| curl | 8.18.0 |
| jq | 1.8.1 |
| tree | 2.3.1 |

### NVM Configuration
NVM is configured in ~/.bashrc:
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```

---

## GIT CONFIGURATION (GLOBAL)

```
user.name=Faisal Termizi
user.email=faisal.termizi@gmail.com
init.defaultbranch=main
pull.rebase=true
diff.colormoved=zebra
credential.helper=store
```

---

## BRANCHING STRATEGY

| Branch | Purpose | Rules |
|---|---|---|
| main | Production-ready code | Protected. Never commit directly. |
| develop | Integration branch | All features merge here first. |
| feature/<name> | New features | Short-lived. Merge to develop. |
| fix/<name> | Bug fixes | Merge to develop. |
| hotfix/<name> | Emergency production fixes | Merge to main AND develop. |
| release/<version> | Release preparation | Merge to main when ready. |
| chore/<name> | Tooling, config changes | Non-functional changes. |
| docs/<name> | Documentation only | No code changes. |

---

## COMMIT CONVENTION — CONVENTIONAL COMMITS

Format: `<type>(<scope>): <description>`

| Type | When to use |
|---|---|
| feat | New feature |
| fix | Bug fix |
| chore | Build, tooling, no production code change |
| docs | Documentation only |
| style | Formatting, no logic change |
| refactor | Code restructure, no feature or fix |
| test | Adding or fixing tests |
| ci | CI/CD pipeline changes |
| perf | Performance improvement |
| revert | Reverting a previous commit |

commitlint config is at: /home/faisal/projects/cloudpos-v2/commitlint.config.js

---

## ATLASSIAN WORKSPACE

| Item | Value |
|---|---|
| Site URL | https://faisaltermizi.atlassian.net |
| Cloud ID | e9db6300-8068-4d21-9f86-5f0f8087b21a |
| Jira Project | CloudPOS — Key: CPOS |
| Jira Project Type | Scrum, Team-managed software |
| Confluence Space | CloudPOS — Key: CPOS |
| Confluence Space ID | 1474564 |
| Confluence Home Page ID | 1474737 |

### Confluence Page IDs
| Page | ID |
|---|---|
| CloudPOS Home | 1474737 |
| Architecture & Design | 1474796 |
| Technology Stack Reference | (child of 1474796) |
| Weekly Progress | 1572865 |
| Week 0 Progress Page | 1441795 |
| Runbooks | (top level) |
| Postmortems | (top level) |

### Jira Epics
| Key | Summary |
|---|---|
| CPOS-1 | Week 0 — DevOps Foundations & Environment Setup |
| CPOS-2 | Week 1 — Monorepo, Services & Infrastructure |
| CPOS-3 | Week 2 — Authentication, RBAC, Catalog & Inventory |
| CPOS-4 | Week 3 — Orders, Payments & Reporting |
| CPOS-5 | Week 4 — Kubernetes & Helm |
| CPOS-6 | Week 5 — CI/CD Pipelines |
| CPOS-7 | Week 6 — DevSecOps |
| CPOS-8 | Week 7 — Observability |
| CPOS-9 | Week 8 — Site Reliability Engineering (SRE) |
| CPOS-10 | Week 9 — AIOps Anomaly Detection |
| CPOS-11 | Week 10 — Self-Healing & Auto-Remediation |
| CPOS-12 | Week 11 — Predictive Scaling |
| CPOS-13 | Week 12 — ChatOps, LLMOps & Final Demonstration |

### Jira Week 0 Tasks
| Key | Summary | Status |
|---|---|---|
| CPOS-14 | W0-T1: Verify WSL2 Ubuntu environment | Done |
| CPOS-15 | W0-T2: Install and verify all tooling | Done |
| CPOS-16 | W0-T3: Git configuration & branching strategy | Done |
| CPOS-17 | W0-T4: Scaffold CloudPOS monorepo structure | Done |
| CPOS-18 | W0-T5: Repository standards & root configuration files | Done |
| CPOS-19 | W0-T6: GitHub repository setup & branch protection | In Progress |

### Jira Transition IDs (CPOS project)
| Transition | ID |
|---|---|
| In Progress | 21 |
| Done | 41 |

---

## PROJECT OBJECTIVE

Build CloudPOS — an enterprise-grade, portfolio-grade, interview-grade cloud-native
Point of Sale platform demonstrating mastery of:

- CloudOps
- Platform Engineering
- DevOps
- DevSecOps
- GitOps
- Kubernetes
- Site Reliability Engineering (SRE)
- AIOps
- LLMOps
- AI-Assisted Operations

---

## TECHNOLOGY STACK (LOCKED — DO NOT CHANGE)

### Frontend
- React + TypeScript + Vite

### Backend Services
- NestJS + TypeScript (all 9 business microservices)

### AIOps Services
- Python (all 4 AIOps components)

### Data
- PostgreSQL (primary database)
- Redis (cache)
- RabbitMQ (messaging)

### Containers & Orchestration
- Docker + Docker Compose (local dev)
- kind (local Kubernetes)
- k3s (optional later)
- Helm (packaging)
- NGINX Ingress Controller

### CI/CD
- GitHub Actions
- GitHub Container Registry (GHCR)

### Observability
- Prometheus, Grafana, Loki, Alertmanager, Tempo (optional)

### DevSecOps
- Gitleaks, Semgrep, Trivy, Syft, Cosign, Kyverno

### GitOps
- ArgoCD (Phase 2)

---

## MICROSERVICES

### NestJS Business Services (apps/)
1. api-gateway
2. auth-service
3. catalog-service
4. inventory-service
5. order-service
6. payment-mock-service
7. reporting-service
8. audit-service
9. notification-service
10. pos-web (React + Vite frontend)

### Python AIOps Services (aiops/)
1. aiops-detector
2. remediation-controller
3. predictive-scaler
4. chatops-bot

---

## AUTHORIZATION MODEL

- Roles: Admin, Supervisor, Cashier
- Auth: JWT
- Authorization: RBAC

---

## MONOREPO STRUCTURE

```
/home/faisal/projects/cloudpos-v2/
├── aiops/
│   ├── aiops-detector/
│   ├── chatops-bot/
│   ├── predictive-scaler/
│   └── remediation-controller/
├── apps/
│   ├── api-gateway/
│   ├── audit-service/
│   ├── auth-service/
│   ├── catalog-service/
│   ├── inventory-service/
│   ├── notification-service/
│   ├── order-service/
│   ├── payment-mock-service/
│   ├── pos-web/
│   └── reporting-service/
├── docs/
├── infra/
│   ├── docker/
│   ├── gitops/
│   ├── helm/
│   ├── kubernetes/
│   ├── observability/
│   └── security/
├── pipelines/
├── runbooks/
├── .editorconfig
├── .gitattributes
├── .gitignore
├── commitlint.config.js
├── package.json
├── pnpm-workspace.yaml
└── README.md
```

---

## ROOT CONFIGURATION FILES

### pnpm-workspace.yaml
```yaml
packages:
  - 'apps/*'
  - 'aiops/*'
```

### package.json
```json
{
  "name": "cloudpos-v2",
  "version": "0.1.0",
  "description": "CloudPOS — Enterprise-grade cloud-native Point of Sale platform",
  "private": true,
  "type": "module",
  "scripts": {
    "lint:commit": "commitlint --from HEAD~1 --to HEAD --verbose"
  },
  "author": "Faisal Termizi",
  "license": "MIT",
  "devDependencies": {
    "@commitlint/cli": "^21.0.2",
    "@commitlint/config-conventional": "^19.8.1"
  }
}
```

### commitlint.config.js
```js
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', [
      'feat','fix','chore','docs','style',
      'refactor','test','ci','perf','revert'
    ]],
    'scope-case': [2, 'always', 'kebab-case'],
    'subject-case': [2, 'never', ['sentence-case','start-case','pascal-case','upper-case']],
    'subject-max-length': [2, 'always', 100],
    'body-max-line-length': [2, 'always', 200],
  },
};
```

### .editorconfig
```ini
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false

[Makefile]
indent_style = tab

[*.{yml,yaml}]
indent_size = 2

[*.{json,jsonc}]
indent_size = 2
```

### .gitattributes
```
* text=auto eol=lf
*.png binary
*.jpg binary
*.jpeg binary
*.gif binary
*.ico binary
*.pdf binary
*.zip binary
*.tar.gz binary
```

### .gitignore (key entries)
```
node_modules/
.pnpm-store/
dist/
build/
.env
.env.*
!.env.example
*.log
.DS_Store
coverage/
__pycache__/
.venv/
```

---

## 12-WEEK ROADMAP

### Week 0 — DevOps Foundations (IN PROGRESS)
- T1 ✅ WSL2 environment verify
- T2 ✅ Tooling installation
- T3 ✅ Git config & branching strategy
- T4 ✅ Monorepo scaffold
- T5 ✅ Repository standards & root config files
- T6 🔄 GitHub repository & branch protection ← RESUME HERE

### Week 1 — Monorepo, Services & Infrastructure
- Scaffold all 9 NestJS services with NestJS CLI
- Scaffold React + Vite frontend (pos-web)
- Docker Compose for local dev (PostgreSQL, Redis, RabbitMQ)
- Health endpoints on all services
- Structured JSON logging on all services

### Week 2 — Authentication, RBAC, Catalog & Inventory
- JWT auth implementation in auth-service
- RBAC with Admin/Supervisor/Cashier roles
- Product catalog CRUD in catalog-service
- Stock management in inventory-service
- Redis caching for catalog

### Week 3 — Orders, Payments & Reporting
- Order lifecycle in order-service
- Payment simulation in payment-mock-service
- Cart, discounts, taxes, receipts
- Returns and refunds
- Sales reporting in reporting-service

### Week 4 — Kubernetes & Helm
- kind cluster setup (multi-node)
- Helm charts for all services
- NGINX Ingress Controller
- Namespace strategy
- Resource limits and requests

### Week 5 — CI/CD Pipelines
- GitHub Actions workflows
- Lint → Test → Build → Containerise → Push GHCR → Deploy
- Environment promotion strategy
- GHCR image management

### Week 6 — DevSecOps
- Gitleaks (secret scanning)
- Semgrep (SAST)
- Trivy (container + dependency scanning)
- Syft (SBOM generation)
- Cosign (image signing)
- Kyverno policies:
  - No latest image tag
  - No privileged containers
  - Non-root containers
  - Resource limits required
  - Signed images required

### Week 7 — Observability
- Prometheus metrics on all services (/metrics endpoint)
- Health endpoints (/health) on all services
- Grafana dashboards — Golden Signals
- Loki log aggregation
- Alertmanager alert routing
- Correlation IDs and Trace IDs on all services
- Structured JSON logging

### Week 8 — SRE
- SLI/SLO definitions for all services
- Error budget tracking
- Operational runbooks
- Postmortem template and process
- Failure simulations:
  - Database outage
  - Memory leak
  - High latency injection
  - Queue backlog
  - Service crash
  - Resource exhaustion

### Week 9 — AIOps Anomaly Detection
- aiops-detector Python service
- Isolation Forest anomaly detection
- Time-series forecasting
- Statistical baselines
- Detect: error spikes, latency spikes, CPU/memory anomalies, queue lag, traffic anomalies

### Week 10 — Self-Healing & Auto-Remediation
- remediation-controller Python service
- Automated: pod restarts, deployment scaling, release rollbacks
- Consumer restart, queue bottleneck clearing
- Full audit trail for all remediation actions

### Week 11 — Predictive Scaling
- predictive-scaler Python service
- Historical Prometheus metrics analysis
- Predict: future traffic, CPU, memory, queue backlog
- Compare reactive HPA vs predictive scaling
- Document and visualise results

### Week 12 — ChatOps, LLMOps & Final Demonstration
- chatops-bot Python service
- Bot commands: /incident summary, /service health, /suggest remediation
- LLM integration for:
  - Incident summaries
  - Root cause hypotheses
  - Remediation recommendations
  - Runbook updates
  - Postmortem drafts
  - Timeline reconstruction
- Final end-to-end demo:
  1. Deploy CloudPOS
  2. Generate load with k6
  3. AI detects anomaly
  4. Incident created automatically
  5. Self-healing triggered
  6. AI incident summary generated
  7. AI RCA generated
  8. AI runbook update generated
  9. Recovery verified in Grafana
  10. Postmortem report produced

---

## SRE REQUIREMENTS

Golden Signals for all services:
- Latency
- Traffic
- Errors
- Saturation

All services must expose:
- /health
- /metrics

All services must support:
- Structured JSON logging
- Correlation IDs
- Trace IDs
- Prometheus metrics

---

## POS MODULES TO IMPLEMENT

- Authentication & Authorization
- Product Catalog
- Inventory Management
- Sales Checkout
- Cart Management
- Discounts & Taxes
- Receipt Generation
- Returns & Refunds
- Customer Loyalty
- Sales Reporting
- Audit Logging
- Notifications

---

## LEARNING METHODOLOGY

For every lesson follow this exact structure:
1. WHAT — what is this thing
2. WHY — why does it matter, what problem does it solve
3. HOW — step by step implementation
4. VERIFY — how to confirm it worked

Use the Feynman technique. Push deep understanding with Socratic questioning.
Never skip fundamentals. Teach like a senior architect mentoring an engineer.

---

## CURRENT STATE SUMMARY (as of 07 June 2026)

### Completed This Session
- WSL2 Ubuntu 26.04 environment fully verified
- All tooling installed and verified (see versions above)
- Git configured globally with Conventional Commits standard
- commitlint v21.0.2 installed and verified working
- Monorepo scaffold created at /home/faisal/projects/cloudpos-v2
- All root config files created (.editorconfig, .gitattributes, .gitignore, commitlint.config.js, package.json, README.md)
- pnpm workspace initialised
- Git repository initialised on main branch
- Jira CloudPOS project (CPOS) created and populated with 13 Epics + 6 Week 0 Tasks
- Confluence CloudPOS space created with full page hierarchy

### Resume Point
**CPOS-19 — W0-T6: GitHub Repository Setup & Branch Protection**

First command to run on resume:
```bash
gh --version 2>/dev/null || echo "gh: NOT INSTALLED"
git -C ~/projects/cloudpos-v2 remote -v
```

---

## NOTES FOR CLAUDE CODE

- All commands run inside WSL2 Ubuntu at /home/faisal/projects/cloudpos-v2
- Never use ~/  shorthand in scripts — always use full path /home/faisal/
- Always update Jira and Confluence after completing each task
- Jira Cloud ID: e9db6300-8068-4d21-9f86-5f0f8087b21a
- Confluence Space ID: 1474564
- Always confirm Atlassian actions before executing
- Use pnpm not npm for all package operations inside the monorepo
- Node.js is managed via nvm — source nvm before any node/npm/pnpm commands if needed
- commitlint config is at repo root — always reference it with --config commitlint.config.js
- Git default branch is main
- develop branch will be created in CPOS-19
- Use --no-ff flag for all feature branch merges

