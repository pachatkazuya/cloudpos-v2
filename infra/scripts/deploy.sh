#!/bin/bash
# Loads Docker images into kind and deploys CloudPOS via Helm.
# Usage: ./infra/scripts/deploy.sh [TAG] [NAMESPACE]
#   TAG       — image tag to deploy (default: dev)
#   NAMESPACE — Kubernetes namespace (default: cloudpos)
set -euo pipefail

REPO_ROOT=/home/faisal/projects/cloudpos-v2
TAG="${1:-dev}"
NAMESPACE="${2:-cloudpos-v2}"
CLUSTER_NAME="cloudpos"
RELEASE_NAME="cloudpos-v2"

SERVICES=(
  auth-service
  catalog-service
  inventory-service
  order-service
  payment-mock-service
  reporting-service
)

# --- Load images into kind ---
echo "=== Loading images into kind cluster '${CLUSTER_NAME}' ==="
for SERVICE in "${SERVICES[@]}"; do
  IMAGE="cloudpos-v2/${SERVICE}:${TAG}"
  echo "  Loading ${IMAGE}..."
  kind load docker-image "${IMAGE}" --name "${CLUSTER_NAME}"
done

# --- Helm setup ---
echo ""
echo "=== Setting up Helm ==="
if ! helm repo list 2>/dev/null | grep -q bitnami; then
  helm repo add bitnami https://charts.bitnami.com/bitnami
fi
helm repo update bitnami

echo ""
echo "=== Building chart dependencies ==="
helm dependency build "${REPO_ROOT}/infra/helm/cloudpos"

# --- Create namespace ---
kubectl create namespace "${NAMESPACE}" --dry-run=client -o yaml | kubectl apply -f -

# --- Deploy ---
echo ""
echo "=== Deploying release '${RELEASE_NAME}' to namespace '${NAMESPACE}' ==="
helm upgrade --install "${RELEASE_NAME}" \
  "${REPO_ROOT}/infra/helm/cloudpos" \
  --namespace "${NAMESPACE}" \
  --create-namespace \
  --values "${REPO_ROOT}/infra/helm/cloudpos/values.yaml" \
  --values "${REPO_ROOT}/infra/helm/cloudpos/values-dev.yaml" \
  --set image.tag="${TAG}" \
  --wait \
  --timeout 5m0s

echo ""
echo "=== Deployment complete ==="
kubectl get pods -n "${NAMESPACE}"
echo ""
echo "Add to /etc/hosts (or C:\\Windows\\System32\\drivers\\etc\\hosts on Windows):"
echo "  127.0.0.1  cloudpos.local"
echo ""
echo "Test endpoints (kind maps port 80 → host 8080):"
echo "  curl http://cloudpos.local:8080/api/auth/health"
echo "  curl http://cloudpos.local:8080/api/catalog/health"
