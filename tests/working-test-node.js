const { chromium } = require('playwright');
const fs = require('fs');

async function runTests() {
  
  const resultsFile = 'IT3040_IT23183186_TestCases.csv';
  fs.writeFileSync(resultsFile, 'TC ID,Test case name,Input length type,Input,Expected output,Actual output,Status,What is covered by the test\n', 'utf8');
  
  const testCases = [

{
tcId:'Pos_Fun_0001',
name:'Convert simple daily statement',
input:'oyaata nidhimathadha?',
expected:'ඔයාට නිදිමතද?',
type:'S',
what:'Daily language usage; Simple sentence; Accuracy validation'
},
{
tcId:'Pos_Fun_0002',
name:'Convert compound sentence with cause',
input:'mama wade giyee naee udhee vaessa nisaa.',
expected:'මම වැඩට ගියේ නෑ උදේ වැස්ස නිසා.',
type:'S',
what:'Daily language usage; Compound sentence; Accuracy validation'
},
{
tcId:'Pos_Fun_0003',
name:'Convert complex conditional sentence',
input:'eyaa epaa kiyanavaa nam mata karanna dheyak naehae.',
expected:'එයා එපා කියනවා නම් මට කරන්න දෙයක් නැහැ.',
type:'S',
what:'Daily language usage; Complex sentence; Accuracy validation'
},
{
tcId:'Pos_Fun_0004',
name:'Convert interrogative with question word',
input:'ayya kawaddaha enna hithan inne?',
expected:'අයියා ගෙදර එන්න හිතන් ඉන්නෙ කවද්ද',
type:'S',
what:'Interrogative sentence; Accuracy validation'
},
{
tcId:'Pos_Fun_0005',
name:'Convert imperative command',
input:'ikmanata enna',
expected:'ඉක්මනට එන්න',
type:'S',
what:'Imperative command; Accuracy validation'
},
{
tcId:'Pos_Fun_0006',
name:'Convert positive statement',
input:'oba nivaeradhi eeka godak hodha dheyak.',
expected:'ඔබ නිවැරදි ඒක ගොඩක් හොඳ දෙයක්.',
type:'S',
what:'Positive statement; Accuracy validation'
},
{
tcId:'Pos_Fun_0007',
name:'Convert negative statement',
input:'obata karanna baehae.',
expected:'ඔබට කරන්න බැහැ.',
type:'S',
what:'Negative form; Accuracy validation'
},
{
tcId:'Pos_Fun_0008',
name:'Convert common greeting',
input:'obata suBha anaagathayak veevaa!',
expected:'ඔබට සුභ අනාගතයක් වේවා!',
type:'S',
what:'Greeting sentence; Accuracy validation'
},
{
tcId:'Pos_Fun_0009',
name:'Convert polite request',
input:'anee mata samaavelaa, mee dhee karanna udawv karanna.',
expected:'අනේ මට සමාවෙලා, මේ දේ කරන්න උදව් කරන්න.',
type:'S',
what:'Polite request; Accuracy validation'
},
{
tcId:'Pos_Fun_0010',
name:'Convert common response',
input:'oba nivaeradhi.',
expected:'ඔබ නිවැරදි.',
type:'S',
what:'Simple response; Accuracy validation'
},
{
tcId:'Pos_Fun_0011',
name:'Convert informal command',
input:'puLuvan dheyak karapan',
expected:'පුළුවන් දෙයක් කරපන්',
type:'S',
what:'Informal command; Accuracy validation'
},
{
tcId:'Pos_Fun_0012',
name:'Convert daily expression',
input:'mata theerum ganna baehae.',
expected:'මට තේරුම් ගන්න බැහැ.',
type:'S',
what:'Daily expression; Accuracy validation'
},
{
tcId:'Pos_Fun_0013',
name:'Convert phrase pattern',
input:'yanna kanna.',
expected:'යන්න කන්න.',
type:'S',
what:'Phrase pattern; Accuracy validation'
},
{
tcId:'Pos_Fun_0014',
name:'Convert spaced sentence',
input:'mata vaedata yanna one udhee namaya vedhdhi.',
expected:'මට වැඩට යන්න ඕනෙ උදේ නමය වෙද්දි.',
type:'S',
what:'Spacing + sentence accuracy'
},
{
tcId:'Pos_Fun_0015',
name:'Convert repeated emphasis',
input:'baee baee baee',
expected:'බෑ බෑ බෑ.',
type:'S',
what:'Repeated words; Accuracy validation'
},
{
tcId:'Pos_Fun_0016',
name:'Convert past tense',
input:'giya sathiyee mama pansalata giyaa.',
expected:'ගිය සතියේ මම පන්සලට ගියා',
type:'S',
what:'Past tense; Accuracy validation'
},
{
tcId:'Pos_Fun_0017',
name:'Convert present tense',
input:'mama dhaen kaempas ekee thunvana vasare innee.',
expected:'මම දැන් කැම්පස් එකේ තුන්වන වසරෙ ඉන්නේ.',
type:'S',
what:'Present tense; Accuracy validation'
},
{
tcId:'Pos_Fun_0018',
name:'Convert future tense',
input:'mama anaagathayee saarThaka pudhgalayek venavaa',
expected:'මම අනාගතයේ සාර්ථක පුද්ගලයෙක් වෙනවා.',
type:'S',
what:'Future tense; Accuracy validation'
},
{
tcId:'Pos_Fun_0019',
name:'Convert negation pattern',
input:'mama kisi dheyak dhannee naee.',
expected:'මම කිසි දෙයක් දන්නේ නෑ',
type:'S',
what:'Negation pattern; Accuracy validation'
},
{
tcId:'Pos_Fun_0020',
name:'Convert singular pronoun',
input:'dhaen eyaa vaedata yannee naee',
expected:'දැන් එයා වැඩට යන්නේ නෑ.',
type:'S',
what:'Pronoun handling'
},
{
tcId:'Pos_Fun_0021',
name:'Convert plural pronoun',
input:'api weda karamu.',
expected:'අපි වැඩ කරමු.',
type:'S',
what:'Plural pronoun'
},
{
tcId:'Pos_Fun_0022',
name:'Mixed Sinhala + English',
input:'mama heta office enavaa. Zoom meeting ekak thiyennee 10 AM.',
expected:'මම හෙට office එනවා. Zoom meeting එකක් තියෙන්නේ 10 AM.',
type:'M',
what:'Mixed language handling'
},
{
tcId:'Pos_Fun_0023',
name:'Sentence with punctuation',
input:'oba asaneependha?',
expected:'ඔබ අසනීපෙන්ද?',
type:'S',
what:'Punctuation handling'
},
{
tcId:'Pos_Fun_0024',
name:'Sentence with time',
input:'mama 7.30 AM walataa enavaa.',
expected:'මම 7.30 AM වලට එනවා.',
type:'S',
what:'Time format handling'
},
{
tcId:'Neg_Fun_0001',
name:'Joined words robustness',
input:'mata epaama velaa innee.',
expected:'මට එපාම වෙලා ඉන්නේ',
type:'S',
what:'Robustness — joined words'
},
{
tcId:'Neg_Fun_0002',
name:'Long paragraph',
input:'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura...',
expected:'දිව්වා සුළි කුණාටුව සමඟ ඇති වූ ගංවතුර...',
type:'L',
what:'Long text robustness'
},
{
tcId:'Neg_Fun_0003',
name:'Heavy slang',
input:'ela machan! supiri!!',
expected:'එල මචන්! සුපිරි!!',
type:'S',
what:'Slang handling'
},
{
tcId:'Neg_Fun_0004',
name:'Multiple spaces',
input:'dhaen obagee thaththvaya kohomadha?',
expected:'දැන් ඔබගේ තත්ත්වය කොහොමද?',
type:'S',
what:'Spacing robustness'
},
{
tcId:'Neg_Fun_0006',
name:'Special characters',
input:'mama Rs. 5000/= gaththaa.',
expected:'මම Rs. 5000/= ගත්තා.',
type:'S',
what:'Special characters'
},
{
tcId:'Neg_Fun_0007',
name:'Line breaks',
input:'mama gedhara yanavaa.\noyaa enavadha?',
expected:'මම ගෙදර යනවා.\nඔයා එනවද?',
type:'M',
what:'Line break handling'
},
{
tcId:'Neg_Fun_0010',
name:'Currency and date',
input:'mama 25/12/2025 walataa Rs. 1500 dhunnaa.',
expected:'මම 25/12/2025 වලට Rs. 1500 දුන්නා.',
type:'S',
what:'Date + currency'
},
{
tcId:'Pos_UI_0001',
name:'Realtime conversion UI',
input:'mama gedhara yanavaa',
expected:'මම ගෙදර යනවා',
type:'S',
what:'UI realtime conversion'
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
  
}

runTests().catch(console.error);
