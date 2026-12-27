@echo off
cd /d "%~dp0"
node Vorschau.mjs
if errorlevel 1 pause
