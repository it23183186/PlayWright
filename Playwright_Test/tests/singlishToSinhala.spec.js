// tests/singlishToSinhala.spec.js
const { test, expect } = require("@playwright/test");
const { writeResult, init } = from ("../IT23183186_generate_excel.js");
const testCases = require("./testCases.js");

test.beforeAll(async () => {
  await init();
});

testCases.forEach(tc => {
  test(tc.tcId + " - " + tc.name, async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/");

    const inputBox = await page.getByRole("textbox", { name: "Input Your Singlish Text Here." });
    const outputBox = page.locator("#output"); // Adjust selector if needed

    await inputBox.fill(tc.input);

    // Wait for real-time output (max 5 seconds)
    await expect(outputBox).toHaveText(/.+/, { timeout: 5000 });
    const actualOutput = (await outputBox.textContent())?.trim();

    // Check pass/fail
    const status = actualOutput === tc.expected ? "Pass" : "Fail";

    await writeResult({
      tcId: tc.tcId,
      name: tc.name,
      inputLength: tc.inputLength,
      input: tc.input,
      expected: tc.expected,
      actualOutput,
      status,
      justification:
        status === "Pass"
          ? "Sinhala output generated correctly in real-time."
          : "Mismatch between expected and actual Sinhala output.",
      coveredBy: tc.coveredBy
    });

    expect(actualOutput).toBe(tc.expected);
  });
});
