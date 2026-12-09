@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 梯子星球 TIZI PLANET 本地预览服务器...
echo 启动完成后将自动打开 http://127.0.0.1:4321/
echo 关闭此窗口即可停止预览服务器。
start "" http://127.0.0.1:4321/
npm run preview -- --host 127.0.0.1 --port 4321
pause
