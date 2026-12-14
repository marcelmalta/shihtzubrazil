@echo off
chcp 65001 >nul
title Bot Local de Videos da Live - ShihTzu Brazil
cd /d "%~dp0"
echo Iniciando Bot Local de Tratamento de Videos da Live (ShihTzu Brazil)...
python live_video_bot.py
pause
