# Simple local web server for HK ETA app (PowerShell)
Write-Host "Starting local server for HK Transport ETA..." -ForegroundColor Cyan
Write-Host "Open http://localhost:8080 in your browser" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop" -ForegroundColor Yellow
python -m http.server 8080
