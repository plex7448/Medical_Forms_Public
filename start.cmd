@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul 2>&1
title Medical Forms - local server
pushd "%~dp0"
if errorlevel 1 goto folder_error
if not exist "runtime\win-x64\node.exe" goto runtime_missing
if not exist "windows-launcher.cjs" goto files_missing
if not exist "server.cjs" goto files_missing
if not exist "dist\index.html" goto files_missing

echo Medical Forms - Windows x64
echo Keep this window open while using the app.
echo If the browser does not open, use http://127.0.0.1:8787
echo.
>>"startup.log" echo [Windows launcher] %DATE% %TIME%
"%CD%\runtime\win-x64\node.exe" --version >>"startup.log" 2>&1
if errorlevel 1 goto runtime_failed
"%CD%\runtime\win-x64\node.exe" "%CD%\windows-launcher.cjs"
set "launch_result=%ERRORLEVEL%"
echo.
if not "%launch_result%"=="0" echo Launch failed. See startup.log in this folder.
echo Server stopped. Press any key to close this window.
pause >nul
popd
exit /b %launch_result%

:runtime_failed
echo Bundled Node.js could not start. Windows 10/11 x64 is required.
echo Check startup.log for the system error. Do not run from inside the archive.
type "startup.log"
goto launch_error

:runtime_missing
echo Bundled Node.js is missing: runtime\win-x64\node.exe
echo Extract the ENTIRE Windows archive to a folder before running start.cmd.
echo If node.exe was quarantined, check Windows Security history.
goto launch_error

:files_missing
echo Application files are missing. Extract the entire archive again.
goto launch_error

:launch_error
pause
popd
exit /b 1

:folder_error
echo Cannot open the application folder. Extract it to a writable local folder.
pause
exit /b 1
