// IT23183186_generate_excel.js
const ExcelJS = require("exceljs");
const path = require("path");
const fs = require("fs");

// Make sure results folder exists
const resultsFolder = path.join(__dirname, "results");
if (!fs.existsSync(resultsFolder)) fs.mkdirSync(resultsFolder);

const filePath = path.join(resultsFolder, "IT23183186-IT3040TestCases.xlsx");

const workbook = new ExcelJS.Workbook();
let sheet;

async function init() {
  try {
    await workbook.xlsx.readFile(filePath);
    sheet = workbook.getWorksheet("TestCases") || workbook.addWorksheet("TestCases");
  } catch (err) {
    sheet = workbook.addWorksheet("TestCases");
    sheet.addRow([
      "TC ID",
      "Test Case Name",
      "Input Length Type",
      "Input",
      "Expected Output",
      "Actual Output",
      "Status",
      "Accuracy Justification / Description",
      "What is covered by the test"
    ]);
  }
}

async function writeResult(tc) {
  if (!sheet) await init();

  sheet.addRow([
    tc.tcId,
    tc.name,
    tc.inputLength,
    tc.input,
    tc.expected || "N/A",
    tc.actualOutput || "",
    tc.status,
    tc.justification,
    tc.coveredBy
  ]);

  await workbook.xlsx.writeFile(filePath);
}

module.exports = { writeResult, init };
