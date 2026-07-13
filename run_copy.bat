@echo off
title Setup Portfolio Images
echo ====================================================================
echo             Setting Up Images for Personal Portfolio
echo ====================================================================
echo.

where python >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [INFO] Python found. Running copy_images.py...
    python copy_images.py
) else (
    echo [ERROR] Python is not installed or not in your PATH.
    echo Please install Python to copy the generated portfolio images automatically.
    echo.
    echo If you want to copy them manually:
    echo Source files are in the artifacts folder:
    echo - C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\profile_headshot_1783839260427.png
    echo - C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project1_ecommerce_1783839311491.png
    echo - C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project2_task_manager_1783839324931.png
    echo - C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project3_weather_1783839338452.png
    echo - C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project4_portfolio_1783839351807.png
    echo - C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\technova_labs_1783840340521.png
    echo.
    echo Destinations:
    echo - Portfolio images -> WebDev-L1-PersonalPortfolio\images\
    echo - Landing Page images -> WebDev-L1-LandingPage\images\
)

echo.
pause
