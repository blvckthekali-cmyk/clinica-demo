@echo off
REM ====================================================================
REM  Demo de clinica - desplegar en Vercel
REM  Doble clic. La primera vez inicia sesion (se abre el navegador) y
REM  hace unas preguntas simples; despues sube la demo a produccion.
REM  Vercel instala y construye en la nube (no hace falta build local).
REM ====================================================================
title Demo de clinica - desplegar en Vercel
cd /d "%~dp0"

where vercel >nul 2>nul
if errorlevel 1 (
  echo  Instalando la CLI de Vercel...
  call npm i -g vercel
)

echo.
echo  Comprobando sesion de Vercel...
vercel whoami >nul 2>nul
if errorlevel 1 (
  echo  No hay sesion. Iniciando sesion (se abrira tu navegador)...
  call vercel login
)

echo.
echo  Desplegando la demo a produccion...
call vercel --prod

echo.
echo  Listo. Arriba veras la URL publica (https://...vercel.app)
echo  Personalizala por prospecto anadiendo parametros a la URL, por ejemplo:
echo    ...vercel.app/?clinica=Sonrisa%%20Dental^&tipo=dental^&color=%%231E6BE6^&ciudad=Madrid
pause
