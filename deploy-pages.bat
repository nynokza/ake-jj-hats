@echo off
setlocal
cd /d "%~dp0"
echo ============================================================
echo  Publish site\ to GitHub Pages (branch: gh-pages)
echo  Live URL: https://nynokza.github.io/ake-jj-hats/
echo ============================================================
echo.
echo [1/3] Building publish branch from site\ ...
git subtree split --prefix site -b __pages_publish
if errorlevel 1 (
  echo.
  echo FAILED: please commit your changes in site\ first ^(git add site ^&^& git commit^).
  pause
  exit /b 1
)
echo.
echo [2/3] Pushing to origin gh-pages ...
git push -f origin __pages_publish:gh-pages
if errorlevel 1 (
  git branch -D __pages_publish
  echo.
  echo FAILED: git push was rejected. Check your network / GitHub login ^(gh auth status^).
  pause
  exit /b 1
)
echo.
echo [3/3] Cleaning up ...
git branch -D __pages_publish
echo.
echo Done! The site will be updated in about 30-60 seconds:
echo   https://nynokza.github.io/ake-jj-hats/
echo.
pause
