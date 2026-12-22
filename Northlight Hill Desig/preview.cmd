@echo off
setlocal
cd /d "%~dp0"
set "PORT=8080"
set "URL=http://localhost:%PORT%/templates/home/Home.dc.html"

rem --- second pass: wait for the server, then open the browser ---
if "%~1"=="openbrowser" (
  timeout /t 2 /nobreak >nul
  start "" "%URL%"
  exit /b
)

echo.
echo   Vietnamese Bridge Edmonton - local preview
echo   ------------------------------------------
echo   Home     %URL%
echo   About    http://localhost:%PORT%/templates/about/About.dc.html
echo   Gallery  http://localhost:%PORT%/templates/gallery/Gallery.dc.html
echo   Events   http://localhost:%PORT%/templates/events/Events.dc.html
echo   Contact  http://localhost:%PORT%/templates/contact/Contact.dc.html
echo.
echo   Keep this window open while you browse.
echo   Press Ctrl+C or close this window to stop the server.
echo.

where py >nul 2>&1
if %errorlevel%==0 (
  start "" /min cmd /c ""%~f0" openbrowser"
  py -3 -m http.server %PORT%
  goto :eof
)

where python >nul 2>&1
if %errorlevel%==0 (
  start "" /min cmd /c ""%~f0" openbrowser"
  python -m http.server %PORT%
  goto :eof
)

where npx >nul 2>&1
if %errorlevel%==0 (
  start "" /min cmd /c ""%~f0" openbrowser"
  npx --yes http-server -p %PORT% -c-1
  goto :eof
)

echo   Could not find Python or Node on this machine.
echo   Install either one, then run this file again.
echo.
pause
