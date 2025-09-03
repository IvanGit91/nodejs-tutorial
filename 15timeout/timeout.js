function printHello() {
   console.log( "Hello, World!");
}

// Now call above function after 2 seconds
const t = setTimeout(printHello, 2000);

// Now clear the timer
clearTimeout(t);