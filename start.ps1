# start.ps1
# Starts MongoDB in Docker, seeds the database,
# starts the backend and frontend.

$ErrorActionPreference = "Stop"

Write-Host "Starting MongoDB..." -ForegroundColor Cyan
docker compose up -d mongo

Write-Host "Waiting for MongoDB to become healthy..." -ForegroundColor Cyan

$maxAttempts = 30
$attempt = 0
$healthy = $false

while ($attempt -lt $maxAttempts) {
    $status = docker inspect --format "{{.State.Health.Status}}" insureflow-mongo 2>$null

    if ($status -eq "healthy") {
        $healthy = $true
        break
    }

    $attempt++
    Start-Sleep -Seconds 1
}

if (-not $healthy) {
    Write-Host "MongoDB did not become healthy." -ForegroundColor Red
    exit 1
}

Write-Host "MongoDB is ready." -ForegroundColor Green

Write-Host "Seeding database..." -ForegroundColor Cyan
npm run seed -w apps/backend

if ($LASTEXITCODE -ne 0) {
    Write-Host "Database seeding failed." -ForegroundColor Red
    exit 1
}

Write-Host "Starting backend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "nx serve backend"

Write-Host "Starting frontend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "nx build frontend; nx start frontend --port=3000"

Write-Host ""
Write-Host "InsureFlow is starting:" -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000"
Write-Host "Backend:  http://localhost:3333"
Write-Host "MongoDB:  mongodb://localhost:27017/insureflow"