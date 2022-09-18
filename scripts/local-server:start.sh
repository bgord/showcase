#!/usr/bin/env bash

# Preload base bash configuration and functions
source bgord-scripts/base.sh

info "Environment: local"
info "Starting server..."

# ==========================================================

export NODE_ENV="local"

npx ts-node-dev \
  --respawn \
  --notify false \
  --prefer-ts \
  --ignore-watch node_modules \
  --ignore-watch frontend \
  --exit-child \
  --transpile-only \
  --rs \
  -- index.ts
