
const fs = require('fs');

// Update file content by appending text
fs.appendFileSync('student.txt', '\nStudent Name: Harshita');

console.log('File updated successfully.');
