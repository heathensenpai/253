@echo off
REM Build Test Script for Restaurant Website (Windows)
REM This script tests if your build will succeed before deploying to Vercel

echo.
echo 🧪 Testing Build Before Deployment...
echo ====================================
echo.

REM Step 1: Clean old files
echo 📦 Step 1: Cleaning old files...
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next
if exist package-lock.json del package-lock.json
echo ✅ Cleaned!
echo.

REM Step 2: Install dependencies
echo 📥 Step 2: Installing dependencies...
call npm install
if errorlevel 1 (
    echo ❌ ERROR: npm install failed!
    echo Check your internet connection and try again.
    pause
    exit /b 1
)
echo ✅ Dependencies installed!
echo.

REM Step 3: Run build
echo 🔨 Step 3: Building application...
call npm run build
if errorlevel 1 (
    echo.
    echo ❌ BUILD FAILED!
    echo ====================================
    echo Your build has errors. Fix them before deploying to Vercel.
    echo Check the error message above for details.
    pause
    exit /b 1
)
echo ✅ Build successful!
echo.

REM Success!
echo 🎉 SUCCESS!
echo ====================================
echo Your build works! You can now deploy to Vercel.
echo.
echo Next steps:
echo 1. git add .
echo 2. git commit -m "Ready for deployment"
echo 3. git push
echo.
echo Vercel will automatically deploy your changes!
echo.
pause

