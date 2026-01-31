@echo off
echo Running Playwright tests...
cd /d "c:/Users/User/OneDrive/Desktop/Y3S2 NOTES/ITPM/Assesment/PlayWright"
npx playwright test --reporter=list
echo Test execution completed.
pause
