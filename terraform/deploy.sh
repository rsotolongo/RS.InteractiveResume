#!/usr/bin/env bash
# Pushes the pre-built image and applies Terraform. CI builds the image in a separate job without Google
# credentials; this script only moves it to Artifact Registry and deploys it.
#   ./deploy.sh                 deploy (asks for confirmation)
#   ./deploy.sh --auto-approve  deploy without confirmation
#   ./deploy.sh --destroy       tear the Cloud Run service down (the bootstrap resources stay)
#
# Needs GOOGLE_CLOUD_PROJECT (and optionally GOOGLE_CLOUD_REGION, default us-central1), the archive
# build/image.tar.gz (a local image tagged interactive-resume:build) and Docker logged in to Artifact Registry
# (CI does it with the deploy account's token).
set -euo pipefail

terraform_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
build="$terraform_dir/build"
destroy=false
flags=()

for arg in "$@"; do
  case "$arg" in
    --destroy) destroy=true ;;
    --auto-approve) flags+=(-auto-approve) ;;
    *) echo "Unknown option: $arg" >&2; exit 1 ;;
  esac
done

project="${GOOGLE_CLOUD_PROJECT:?Set GOOGLE_CLOUD_PROJECT to the Google Cloud project id}"
region="${GOOGLE_CLOUD_REGION:-us-central1}"
name="${TF_VAR_name:-interactive-resume}"
export TF_VAR_project_id="$project" TF_VAR_region="$region"

cd "$terraform_dir"

if [ "$destroy" = true ]; then
  terraform init -input=false
  terraform destroy -var image=unused ${flags[@]+"${flags[@]}"}
  exit 0
fi

registry="$region-docker.pkg.dev"
image="$registry/$project/$name/web:${IMAGE_TAG:-$(date -u +%Y%m%d%H%M%S)}"

if [ -z "${CI:-}" ]; then
  gcloud auth print-access-token | docker login -u oauth2accesstoken --password-stdin "https://$registry"
fi

echo "==> Push the image"
docker load --input "$build/image.tar.gz"
docker tag interactive-resume:build "$image"
docker push "$image"
# The loaded image also carries a digest for its local name, so pick the one in Artifact Registry.
digest="$(docker inspect --format '{{range .RepoDigests}}{{println .}}{{end}}' "$image" | grep -m1 "^${image%:*}@sha256:" || true)"
[ -n "$digest" ] || { echo "No Artifact Registry digest found for $image" >&2; exit 1; }

terraform init -input=false
terraform apply -var "image=$digest" ${flags[@]+"${flags[@]}"}

terraform output
