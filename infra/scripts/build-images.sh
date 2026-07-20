#!/bin/bash
# Builds all CloudPOS service Docker images from the monorepo root.
# Usage: ./infra/scripts/build-images.sh [TAG]
set -euo pipefail

REPO_ROOT=/home/faisal/projects/cloudpos-v2
TAG="${1:-dev}"

SERVICES=(
  auth-service
  catalog-service
  inventory-service
  order-service
  payment-mock-service
  reporting-service
)

cd "$REPO_ROOT"

for SERVICE in "${SERVICES[@]}"; do
  IMAGE="cloudpos-v2/${SERVICE}:${TAG}"
  echo ""
  echo "=== Building ${IMAGE} ==="
  docker build \
    --build-arg SERVICE_NAME="${SERVICE}" \
    --tag "${IMAGE}" \
    --file Dockerfile \
    .
done

echo ""
echo "=== All images built ==="
docker images | grep "^cloudpos-v2/"
