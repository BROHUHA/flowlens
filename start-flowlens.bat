@echo off
title FlowLens Launcher
cd /d "%~dp0"

echo ============================================
echo   Starting FlowLens Analytics Workspace
echo ============================================
echo.

if not exist ".env" (
  if exist ".env.example" (
    copy ".env.example" ".env" >nul
    echo [INFO] Created .env from .env.example
  )
)

where docker >nul 2>nul
if %errorlevel%==0 (
  docker ps -a --format "{{.Names}}" | findstr /x "flowlens-postgres" >nul 2>nul
  if %errorlevel%==0 (
    echo [INFO] Starting PostgreSQL container (flowlens-postgres)...
    docker start flowlens-postgres >nul 2>nul
  ) else (
    echo [INFO] Creating PostgreSQL 16 container (flowlens-postgres)...
    docker run -d --name flowlens-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=flowlens -p 127.0.0.1:5432:5432 postgres:16-alpine >nul 2>nul
  )
  timeout /t 2 /nobreak >nul
) else (
  echo [WARN] Docker not found. Make sure PostgreSQL is running on 127.0.0.1:5432.
)

if not exist "node_modules" (
  echo [INFO] Installing Node dependencies...
  call pnpm install
)

if not exist "public\script.js" (
  echo [INFO] Building tracker script.js...
  call pnpm run build:tracker
)

echo [INFO] Opening http://localhost:3000 in your browser...
start "" cmd /c "timeout /t 4 /nobreak >nul && start http://localhost:3000"

echo [INFO] Starting FlowLens dev server...
call pnpm dev

pause
