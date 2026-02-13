@echo off
echo ========================================
echo  Create Offline Installation Package
echo ========================================
echo.
echo This script prepares everything for offline installation
echo.
echo You need:
echo   1. Internet connection (for downloading)
echo   2. USB drive (to transfer files)
echo.
pause

echo.
echo Step 1: Creating package folder...
if not exist "offline-package" mkdir offline-package
if not exist "offline-package\nodejs" mkdir offline-package\nodejs
if not exist "offline-package\project" mkdir offline-package\project

echo.
echo Step 2: Copying project files...
xcopy /E /I /Y *.* offline-package\project\ /EXCLUDE:offline-package
echo Project files copied!

echo.
echo Step 3: Installing dependencies...
cd offline-package\project
call npm install
cd ..\..

echo.
echo ========================================
echo  Package Created!
echo ========================================
echo.
echo Next steps:
echo   1. Download Node.js installer from: https://nodejs.org/
echo   2. Save to: offline-package\nodejs\
echo   3. Copy entire 'offline-package' folder to USB drive
echo   4. On offline computer: Install Node.js, then copy project
echo.
echo Package location: offline-package\
echo.
pause

