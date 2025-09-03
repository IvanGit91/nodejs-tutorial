// Import events module
const events = require('events');

// Create an eventEmitter object
const eventEmitter = new events.EventEmitter();

// Create an event handler as follows
const connectHandler = function connected() {
  console.log('connection successful.');
}

// Bind the connection event with the handler
eventEmitter.on('connection', connectHandler);

// Bind the data_received event with the anonymous function
eventEmitter.on('data_received', function(){
  console.log('data received successfully.');
});

// Fire the connection event
eventEmitter.emit('connection');

// Fire the data_received event
eventEmitter.emit('data_received');

// The following doesn't fire an event
eventEmitter.emit('nothing');
console.log("Program Ended.");