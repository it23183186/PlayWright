@echo off
echo Running standalone test...
cd /d "c:/Users/User/OneDrive/Desktop/Y3S2 NOTES/ITPM/Assesment/PlayWright"
npx playwright test tests/working-test.spec.js --reporter=list
echo Test completed. Check results.csv for output.
pause
