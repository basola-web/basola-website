@echo off
cd /d "%~dp0"
where npm.cmd >nul 2>nul
if errorlevel 1 (
 echo Bitte Node.js 24 LTS installieren.
 pause
 exit /b 1
)
if not exist node_modules\gsap\package.json goto install
if not exist node_modules\lenis\package.json goto install
if not exist node_modules\three\package.json goto install
if not exist node_modules\.bin\astro.cmd goto install
goto dev
:install
call npm.cmd ci --include=optional
if errorlevel 1 (
 pause
 exit /b 1
)
:dev
call npm.cmd run dev
if errorlevel 1 pause
