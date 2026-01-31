// tests/testCases.js

module.exports = [
  // Positive Functional
  {
    tcId: "Pos_Fun_0001",
    name: "Short greeting phrase",
    input: "oyaata kohomadha?",
    expected: "ඔයාට කොහොමද?",
    inputLength: "S",
    coveredBy:
      "Greeting / request / response | Interrogative (question) | S (≤30 characters) | Accuracy validation"
  },
  {
    tcId: "Pos_Fun_0002",
    name: "Short request sentence",
    input: "mata help ekak karanna puLuvandha?",
    expected: "මට help එකක් කරන්න පුළුවන්ද?",
    inputLength: "S",
    coveredBy:
      "Greeting / request / response | Interrogative (question) | S (≤30 characters) | Accuracy validation"
  },
  {
    tcId: "Pos_Fun_0003",
    name: "Medium daily conversation",
    input: "machan mata adha meeting ekee Zoom link eka email ekak vidhihata evanna puLuvandha?",
    expected: "මචන් මට අද meeting එකේ Zoom link එක email එක විදිහට එවන්න පුළුවන්ද?",
    inputLength: "M",
    coveredBy:
      "Mixed Singlish + English | Compound sentence | M (31–299 characters) | Robustness validation"
  },

  // Negative Functional
  {
    tcId: "Neg_Fun_0001",
    name: "Incorrect spacing causes failure",
    input: "mamagedharayanavaa",
    expected: "මම ගෙදර යනවා",
    inputLength: "S",
    coveredBy:
      "Daily language usage | Simple sentence | S (≤30 characters) | Robustness validation"
  },

  // UI Test
  {
    tcId: "Pos_UI_0001",
    name: "Sinhala output updates automatically in real-time",
    input: "man gedhara yanavaa",
    expected: "මන් ගෙදර යනවා",
    inputLength: "S",
    coveredBy:
      "Usability flow (real-time conversion) | Simple sentence | S (≤30 characters) | Real-time output update behavior"
  }
];
