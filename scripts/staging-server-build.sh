#!/usr/bin/env bash

# Preload base bash configuration and functions
source bgord-scripts/base.sh

OUT_DIR="build"

info "Environment: staging"
export NODE_ENV="staging"

check_if_file_exists .env.staging
check_if_directory_exists node_modules
check_if_file_exists scripts/staging-server-start.sh
validate_environment_file

# ==========================================================

info "Building project!"

# ==========================================================

rm -rf $OUT_DIR
info "Cleaned previous build cache"

# ==========================================================

npx tsc --strict --esModuleInterop --outDir $OUT_DIR
info "Compiled TypeScript"

# ==========================================================

cp package.json $OUT_DIR
cp package-lock.json $OUT_DIR
cd $OUT_DIR
npm ci --omit=dev --ignore-scripts
cd ../
info "Installed packages"

# ==========================================================

cp .env.staging $OUT_DIR
info "Copied .env.staging"

# ==========================================================

cp scripts/staging-server-start.sh $OUT_DIR
info "Copied staging-server-start script"

# ==========================================================
success "Project built correctly!"
