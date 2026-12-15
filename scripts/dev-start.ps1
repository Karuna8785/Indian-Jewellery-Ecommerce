# Launch JewelKart Backend & Frontend on Windows
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\..\backend'; uvicorn app.main:app --reload --port 8000"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\..\frontend'; npm.cmd run dev"
Write-Host "JewelKart starting on http://localhost:5173 (API: http://localhost:8000/docs)" -ForegroundColor Yellow
