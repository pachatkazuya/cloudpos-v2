#!/bin/bash
# Creates the kind cluster and installs NGINX Ingress Controller.
# Run once before the first deploy.
set -euo pipefail

REPO_ROOT=/home/faisal/projects/cloudpos-v2
CLUSTER_NAME="cloudpos"

echo "=== Checking kind cluster '${CLUSTER_NAME}' ==="
if kind get clusters 2>/dev/null | grep -q "^${CLUSTER_NAME}$"; then
  echo "Cluster already exists — skipping creation"
else
  echo "Creating cluster..."
  kind create cluster \
    --name "${CLUSTER_NAME}" \
    --config "${REPO_ROOT}/infra/kubernetes/kind-config.yaml"
fi

echo ""
echo "=== Installing NGINX Ingress Controller ==="
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/kind/deploy.yaml

echo "Waiting for ingress-nginx controller to become ready (up to 120s)..."
kubectl wait \
  --namespace ingress-nginx \
  --for=condition=ready pod \
  --selector=app.kubernetes.io/component=controller \
  --timeout=120s

echo ""
echo "=== Cluster ready ==="
kubectl cluster-info --context "kind-${CLUSTER_NAME}"
echo ""
echo "Next step: run infra/scripts/deploy.sh"
