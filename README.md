# CloudPOS v2

> Enterprise-grade cloud-native Point of Sale platform demonstrating real-world Platform Engineering, DevSecOps, SRE, and AIOps practices.

## Overview

CloudPOS is a microservices-based POS system built as a portfolio-grade project covering the full spectrum of modern cloud engineering disciplines:

- **Platform Engineering** — Kubernetes, Helm, kind, NGINX Ingress
- **DevOps** — GitHub Actions CI/CD, GHCR, pnpm monorepo
- **DevSecOps** — Gitleaks, Semgrep, Trivy, Syft, Cosign, Kyverno
- **GitOps** — ArgoCD (Phase 2)
- **Observability** — Prometheus, Grafana, Loki, Alertmanager
- **SRE** — SLIs, SLOs, Error Budgets, Runbooks, Postmortems
- **AIOps** — Anomaly detection, self-healing, predictive scaling, ChatOps, LLMOps

## Architecture

### Microservices

| Service | Technology | Purpose |
|---|---|---|
| api-gateway | NestJS | Single entry point, routing, rate limiting |
| auth-service | NestJS | JWT authentication, RBAC |
| catalog-service | NestJS | Product catalog management |
| inventory-service | NestJS | Stock management |
| order-service | NestJS | Order lifecycle management |
| payment-mock-service | NestJS | Payment simulation |
| reporting-service | NestJS | Sales analytics and reporting |
| audit-service | NestJS | Audit logging |
| notification-service | NestJS | Event notifications |
| pos-web | React + Vite | POS frontend |

### AIOps Services

| Service | Technology | Purpose |
|---|---|---|
| aiops-detector | Python | Anomaly detection |
| remediation-controller | Python | Self-healing automation |
| predictive-scaler | Python | Predictive scaling |
| chatops-bot | Python | ChatOps + LLMOps |

## Technology Stack

- **Backend:** NestJS, TypeScript
- **Frontend:** React, TypeScript, Vite
- **AIOps:** Python 3.14
- **Database:** PostgreSQL
- **Cache:** Redis
- **Messaging:** RabbitMQ
- **Containers:** Docker
- **Registry:** GitHub Container Registry (GHCR)
- **Kubernetes:** kind (local), k3s (optional)
- **Packaging:** Helm
- **CI/CD:** GitHub Actions
- **Observability:** Prometheus, Grafana, Loki, Alertmanager

## Repository Structure

    cloudpos-v2/
    apps/           # NestJS microservices + React frontend
    aiops/          # Python AIOps services
    infra/          # Kubernetes, Helm, Docker, Observability
    pipelines/      # GitHub Actions workflows
    docs/           # Architecture documentation
    runbooks/       # Operational runbooks

## Getting Started

    # Clone the repository
    git clone https://github.com/<your-username>/cloudpos-v2.git
    cd cloudpos-v2

    # Install dependencies
    pnpm install

## Project Status

| Week | Theme | Status |
|---|---|---|
| 0 | DevOps Foundations | In Progress |
| 1 | Monorepo & Services | Planned |
| 2-3 | Business Services | Planned |
| 4 | Kubernetes & Helm | Planned |
| 5 | CI/CD | Planned |
| 6 | DevSecOps | Planned |
| 7 | Observability | Planned |
| 8 | SRE | Planned |
| 9-12 | AIOps & Final Demo | Planned |

## Author

**Faisal Termizi** — Cloud & Platform Engineering
