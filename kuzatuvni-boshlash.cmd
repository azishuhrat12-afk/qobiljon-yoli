@echo off
title Ozgarishlar kuzatuvchisi
cd /d "%~dp0"
node tools\watch-updates.mjs
echo.
echo Kuzatuvchi toxtadi. Yopish uchun istalgan tugmani bosing.
pause >nul
