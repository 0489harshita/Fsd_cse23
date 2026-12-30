
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

// Greeting event
myEmitter.on('greet', () => {
    console.log("Hello! Welcome to Node.js.");
});

// Exit event
myEmitter.on('exit', () => {
    console.log("Exit event triggered. Goodbye!");
});

// Trigger events
myEmitter.emit('greet');
myEmitter.emit('exit');
