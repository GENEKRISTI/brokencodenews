
@echo off
title BROKENCODE - Portal de Noticias

cd /d "%~dp0"

echo ====================================
echo       INICIANDO BROKENCODE
echo ====================================
echo.

call npm.cmd start

echo.
echo El servidor se ha detenido.
pause
