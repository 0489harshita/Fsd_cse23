
const fs = require('fs');

// Read file content
const data = fs.readFileSync('student.txt', 'utf8');

console.log('File Content:', data);
