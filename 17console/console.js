const fs = require('fs');

const out = fs.createWriteStream('./stdout.log');

const err = fs.createWriteStream('./stderr.log');

const logger = new console.Console(out, err);

// Welcome message
logger.log('Welcome to Tutorialspoint!');

// Hello world message

logger.log('hello world');

// printing to error stream

logger.error(new Error('Oops... something went wrong'));

// print warning

const name = 'NodeJS Tutorial';

logger.warn(`Warning ${name}! Warning!`);