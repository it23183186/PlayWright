const { chromium } = require('playwright');
const fs = require('fs');

async function runTests() {
  
  const resultsFile = 'results.csv';
  fs.writeFileSync(resultsFile, 'TC ID,Test case name,Input length type,Input,Expected output,Actual output,Status,What is covered by the test\n', 'utf8');
  
  const testCases = [
    {
      tcId: 'Pos_Fun_0001',
      name: 'Convert a simple greeting',
      input: 'oyaata kohomadha?',
      expected: 'ඔයාට කොහොමද?',
      type: 'S',
      what: 'Greeting / request / response; Interrogative (question); S (≤30 characters); Accuracy validation'
    },
    {
      tcId: 'Pos_Fun_0002',
      name: 'Convert a polite request',
      input: 'mata udhavvak karanna puLuvandha?',
      expected: 'මට උදව්වක් කරන්න පුළුවන්ද?',
      type: 'S',
      what: 'Greeting / request / response; Interrogative (question); S (≤30 characters); Accuracy validation'
    },
    {
      tcId: 'Pos_Fun_0003',
      name: 'Convert simple statement',
      input: 'mama gedhara yanavaa.',
      expected: 'මම ගෙදර යනවා.',
      type: 'S',
      what: 'Daily language usage; Simple statement; S (≤30 characters); Accuracy validation'
    },
    {
      tcId: 'Pos_Fun_0004',
      name: 'Convert question with who',
      input: 'owoya kaudha?',
      expected: 'ඔව්ය කවුද?',
      type: 'S',
      what: 'Interrogative (question); Question word; S (≤30 characters); Accuracy validation'
    },
    {
      tcId: 'Pos_Fun_0005',
      name: 'Convert future tense statement',
      input: 'mama heta enavaa.',
      expected: 'මම හෙට එනවා.',
      type: 'S',
      what: 'Daily language usage; Future tense; S (≤30 characters); Accuracy validation'
    },
    {
      tcId: 'Neg_Fun_0001',
      name: 'Convert negative statement',
      input: 'mama enavaa neha.',
      expected: 'මම එනවා නෑ.',
      type: 'S',
      what: 'Negative statement; S (≤30 characters); Accuracy validation'
    }
  ];
  
  const browser = await chromium.launch({ 
    headless: false,
    slowMo: 100
  });
  
  try {
    for (const tc of testCases) {
      console.log(`\n=== ${tc.tcId}: ${tc.name} ===`);
      console.log(`Input: "${tc.input}"`);
      console.log(`Expected: "${tc.expected}"`);
      
      const page = await browser.newPage();
      
      try {
        // Go to website
        await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
        await page.waitForTimeout(3000);

        // Find input field
        const inputElement = page.locator('textarea, input[type="text"]').first();
        await inputElement.isVisible();

        // Type text
        await inputElement.click();
        await inputElement.fill('');
        await page.keyboard.type(tc.input, { delay: 100 });

        // Wait for transliteration
        await page.waitForTimeout(2000);

        // Look for output
        let actual = 'OUTPUT_NOT_FOUND';
        const methods = [
          () => page.locator('textarea').nth(1).inputValue(),
          () => page.locator('textarea').last().inputValue(),
          () => page.locator('div').filter({ hasText: tc.expected[0] }).first().innerText(),
          () => page.locator('*').filter({ hasText: tc.expected[0] }).first().innerText()
        ];

        for (const method of methods) {
          try {
            const result = await method();
            if (result && result !== tc.input && result.includes(tc.expected[0])) {
              actual = result;
              break;
            }
          } catch (e) {
            // Try next method
          }
        }

        console.log(`Actual: "${actual}"`);

        // Compare and determine status
        let status = 'Fail';
        if (actual.includes(tc.expected.replace(/[?.]/g, ''))) {
          status = 'Pass';
        }

        console.log(`Status: ${status}`);

        // Save to CSV
        fs.appendFileSync(resultsFile, `"${tc.tcId}","${tc.name}","${tc.type}","${tc.input}","${tc.expected}","${actual}","${status}","${tc.what}"\n`, 'utf8');

      } catch (error) {
        console.error(`Error in test ${tc.tcId}:`, error.message);
        const actual = `ERROR: ${error.message}`;
        const status = 'Fail';
        fs.appendFileSync(resultsFile, `"${tc.tcId}","${tc.name}","${tc.type}","${tc.input}","${tc.expected}","${actual}","${status}","${tc.what}"\n`, 'utf8');
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
  
  console.log('\n=== TEST COMPLETED ===');
  console.log('Check results.csv for detailed output');
}

runTests().catch(console.error);
