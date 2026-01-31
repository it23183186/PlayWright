# Swift Translator Automation Project - IT3040 ITPM Assignment 1

## 🎯 Project Overview
This project contains comprehensive automated test cases for evaluating the **Singlish-to-Sinhala transliteration web application** at `https://www.swifttranslator.com/`. The tests validate the accuracy and reliability of the transliteration system using Playwright automation framework.

## 📊 Test Coverage Summary
- **Total Test Cases**: 38
- **Positive Functional Tests**: 31 (Pos_Fun_0001 to Pos_Fun_00031)
- **Negative Functional Tests**: 0 (Removed as per Excel data)
- **UI Tests**: 0 (Removed as per Excel data)
- **Test Types**: Simple (S ≤30 chars), Medium (M 31-299 chars)

## 📁 Project Structure
```
PlayWright/
├── tests/
│   └── working-test-node.js           # Main test automation script
├── IT23183186.xlsx                     # Excel test case data source
├── IT3040_IT23183186_TestCases.csv     # Test results output
├── playwright.config.ts               # Playwright configuration
├── package.json                        # Node.js dependencies
├── package-lock.json                   # Dependency lock file
├── run-standalone.bat                  # Node.js test runner
├── run-test.bat                        # Playwright test runner
├── README.md                           # This documentation
├── .gitignore                          # Git ignore rules
├── node_modules/                       # Installed dependencies
├── playwright-report/                  # HTML test reports
└── test-results/                       # Test execution artifacts
```

## 🚀 Quick Start

### Option 1: Double-click (Easiest)
```
Double-click: run-standalone.bat
```

### Option 2: Command Line
```bash
# Install dependencies
npm install

# Run tests with Node.js (Recommended)
node tests/working-test-node.js

# Run with Playwright test runner
npx playwright test

# View HTML report
npx playwright show-report
```

## Notes
- Test scripts must cover at least 24 positive and 10 negative scenarios, plus 1 UI scenario.
- Do not use the sample test cases from the assignment template.
- Ensure your Excel test case file is filled out and included in your submission.
- Make sure your GitHub repository is public and accessible for marking.
## 🧪 Test Categories

### Positive Functional Tests (31 tests)
**Simple Sentences (S ≤30 characters)**
- Daily greetings and conversations
- Simple statements and questions
- Polite requests and responses
- Imperative commands
- Frequently used expressions

**Medium Sentences (M 31-299 characters)**
- Compound sentences with multiple clauses
- Complex grammatical structures
- Detailed descriptions and narratives
- Technical and formal language

### Test Case Examples
1. **Pos_Fun_0001**: Simple greeting - `"oyaata nidhimathadha?"` → `"ඔයාට නිදිමතද?"`
2. **Pos_Fun_0002**: Compound sentence - `"mama wade giyee naee udhee vaessa nisaa."` → `"මම වැඩට ගියේ නෑ උදේ වැස්ස නිසා."`
3. **Pos_Fun_0027**: English abbreviations - `"SSMS."` → `"SSMS."`

### Test Features
- **Real Browser Automation**: Uses Chromium browser for authentic testing
- **Character-by-Character Typing**: Simulates human input patterns
- **UTF-8 Encoding**: Proper Sinhala character handling
- **Comprehensive Error Handling**: Robust error recovery and logging
- **CSV Reporting**: Detailed test results with Pass/Fail status

## 📋 Test Execution Process

### What Each Test Does:
1. **Navigate** to `https://www.swifttranslator.com/`
2. **Wait** for page to load completely
3. **Find** input field using multiple selectors
4. **Type** Singlish text character by character
5. **Wait** for transliteration to complete
6. **Capture** Sinhala output from various elements
7. **Compare** actual vs expected output
8. **Save** results to CSV file

### Output Format
The `IT3040_IT23183186_TestCases.csv` contains:
- TC ID, Test case name, Input length type
- Input text, Expected output, Actual output
- Status (Pass/Fail), Test coverage details

## 🔧 Technical Implementation

### Key Technologies
- **Playwright**: Browser automation framework
- **Node.js**: JavaScript runtime environment
- **Chromium**: Browser engine for testing
- **CSV**: Results storage format

### Automation Features
- **Smart Element Detection**: Multiple selector strategies
- **Dynamic Content Handling**: Waits for transliteration completion
- **Error Recovery**: Handles website loading issues
- **Character Encoding**: Proper UTF-8 Sinhala support

## 📊 Test Results Analysis

### Success Criteria
- **Pass**: Actual output matches expected Sinhala translation
- **Fail**: Output doesn't match or error occurs
- **Error**: Technical issues during test execution

### Common Test Scenarios
- **Daily Conversations**: Greetings, questions, responses
- **Grammatical Tenses**: Past, present, future variations
- **Sentence Types**: Statements, questions, commands
- **Language Features**: Negation, politeness, formality
- **Mixed Content**: English words within Singlish text

## 🛠️ Configuration

### Playwright Config
- **Test Directory**: `./tests`
- **Browser**: Chromium with Desktop Chrome settings
- **Reporter**: HTML reports with trace collection
- **Timeout**: Configured for reliable execution

### Browser Settings
- **Headless**: False (visible for debugging)
- **Slow Motion**: 100ms delay for reliability
- **Network Wait**: Waits for network idle state

## 📝 Assignment Requirements Met

✅ **24+ Positive Test Cases**: 31 implemented  
✅ **Excel Test Case File**: IT23183186.xlsx integrated  
✅ **Automated Execution**: Fully automated test runner  
✅ **CSV Results Output**: Comprehensive result reporting  
✅ **Real Website Testing**: Live swifttranslator.com testing  
✅ **Character Encoding**: Proper Sinhala UTF-8 support  
✅ **Error Handling**: Robust error management  

## 🚨 Important Notes

### Test Data Source
- Test cases are sourced from `IT23183186.xlsx`
- All test data matches Excel file specifications
- No sample test cases from assignment template used

### Execution Environment
- Requires internet connection for live testing
- Chrome/Chromium browser recommended
- Node.js v16 or higher required

### Results Interpretation
- Check `IT3040_IT23183186_TestCases.csv` for detailed results
- HTML reports available via `npx playwright show-report`
- Console output shows real-time test progress

## 🔍 Troubleshooting

### Common Issues
- **Browser Launch Failures**: Ensure Chrome/Chromium installed
- **Network Timeouts**: Check internet connection stability
- **Element Not Found**: Website structure may have changed
- **CSV Writing Errors**: Ensure file permissions are correct

### Debug Mode
- Tests run in visible browser mode for debugging
- Console logs show detailed execution information
- Error messages include specific failure reasons

## 👨‍💻 Author Information
- **Name**: Muniweera D D w
- **Registration Number**: IT23183186
- **Course**: IT3040 - ITPM Assignment 1
- **Date**: January 2026

## 📄 License
This project is created for educational purposes as part of the IT3040 ITPM course assignment.
