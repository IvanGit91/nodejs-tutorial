// The process object in Node.js is a global object, although it is defined in process module.
// It is an instance of EventEmitter class. The process object provides information on current Node.js process.
// With the help of a number of methods and properties associated with this object, it is possible to control the current Node.js process.

process.on('beforeExit', (code) => {
    console.log('A beforeExit event occured with code: ', code);
});

process.on('exit', (code) => {
    console.log('Process exit event with code: ', code);
});

console.log('This message is displayed first.');

process.on('exit', function(code) {
    // Following code will never execute.
    setTimeout(function() {
        console.log("This will not run");
    }, 0);

    console.log('About to exit with code:', code);
});
console.log("Program Ended");