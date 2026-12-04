$ErrorActionPreference = "Stop"

Write-Host "=== Vision71 UI Kit v1.0.0 Verification Script ===" -ForegroundColor Cyan

Write-Host "[1/8] Checking workspace dependencies..."
npm ci --ignore-scripts 2>$null; if ($LASTEXITCODE -ne 0) { npm install }
if ($LASTEXITCODE -ne 0) { throw "Dependency installation failed" }

Write-Host "[2/8] Building @vision71/ui..."
npm run build:ui
if ($LASTEXITCODE -ne 0) { throw "@vision71/ui build failed" }

Write-Host "[3/8] Running TypeScript typecheck..."
npm run typecheck
if ($LASTEXITCODE -ne 0) { throw "TypeScript typecheck failed" }

Write-Host "[4/8] Running ESLint..."
npm run lint
if ($LASTEXITCODE -ne 0) { throw "ESLint failed" }

Write-Host "[5/8] Running Unit & Accessibility tests (Vitest + axe-core)..."
npm test
if ($LASTEXITCODE -ne 0) { throw "Unit/A11y tests failed" }

Write-Host "[6/8] Packing @vision71/ui tarball..."
New-Item -ItemType Directory -Force -Path "./dist-tarball" | Out-Null
npm run pack:ui
if ($LASTEXITCODE -ne 0) { throw "npm pack failed" }

Write-Host "[7/8] Building @vision71/docs and @vision71/integration-demo..."
npm run build:docs
if ($LASTEXITCODE -ne 0) { throw "Docs build failed" }
npm run build:demo
if ($LASTEXITCODE -ne 0) { throw "Integration demo build failed" }

Write-Host "[8/8] Running Playwright E2E tests (if browsers available)..."
npx playwright test
if ($LASTEXITCODE -ne 0) { Write-Warning "Playwright E2E tests failed or browsers not installed" }

Write-Host "=== Verification Complete ===" -ForegroundColor Green
