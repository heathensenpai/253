@echo off
echo.
echo ================================================
echo    FINAL BUILD CHECK - PRODUCTION READY TEST
echo ================================================
echo.
echo This script will verify everything is ready for deployment
echo.
pause

echo.
echo [1/3] Cleaning old files...
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next  
if exist package-lock.json del package-lock.json
echo ✅ Cleaned!

echo.
echo [2/3] Installing dependencies...
call npm install
if errorlevel 1 (
    echo.
    echo ❌ INSTALL FAILED!
    echo Check your internet connection
    pause
    exit /b 1
)
echo ✅ Installed!

echo.
echo [3/3] Building for production...
call npm run build
if errorlevel 1 (
    echo.
    echo ❌ BUILD FAILED!
    echo.
    echo Read the error above carefully.
    echo Check ALL_FIXES_APPLIED.md for troubleshooting.
    pause
    exit /b 1
)

echo.
echo ================================================
echo           ✅ SUCCESS! READY TO DEPLOY!
echo ================================================
echo.
echo Your build completed successfully!
echo.
echo NEXT STEPS:
echo 1. git add .
echo 2. git commit -m "Production ready"  
echo 3. git push
echo.
echo Vercel will automatically deploy your site!
echo.
pause

