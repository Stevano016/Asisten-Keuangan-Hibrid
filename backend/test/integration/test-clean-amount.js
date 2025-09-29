// Test spesifik untuk fungsi cleanAmount
const { cleanAmount } = require('./utils/whatsappNLP');

const testCases = [
  '25rb',
  '450rb', 
  '120rb',
  '95rb',
  '50rb',
  '35rb',
  '8jt',
  '2.5jt',
  '2jt5',
  '50000'
];

console.log('🧪 Testing fungsi cleanAmount secara spesifik:\n');

testCases.forEach((testCase, index) => {
  const result = cleanAmount(testCase);
  console.log(`${index + 1}. cleanAmount("${testCase}") = ${result}`);
});