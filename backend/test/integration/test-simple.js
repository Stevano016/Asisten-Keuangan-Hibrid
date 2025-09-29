// Test untuk mengkonfirmasi perilaku fungsi cleanAmount
const whatsappNLP = require('./utils/whatsappNLP');
const { cleanAmount } = whatsappNLP;

console.log('Testing cleanAmount:');

// Test 1: 25rb
console.log('25rb ->', cleanAmount('25rb'));

// Test 2: 450rb  
console.log('450rb ->', cleanAmount('450rb'));

// Test 3: 8jt
console.log('8jt ->', cleanAmount('8jt'));

// Mari juga uji regex sederhana 
const testStr = '25rb';
console.log(`\nTest regex untuk "${testStr}":`);
console.log('replace /[Rp\\\\s]/gi ->', testStr.replace(/[Rp\s]/gi, ''));
console.log('replace /[^\d.,]/g ->', testStr.replace(/[^\d.,]/g, ''));
console.log('combined ->', testStr.replace(/[Rp\s]/gi, '').replace(/[^\d.,]/g, ''));