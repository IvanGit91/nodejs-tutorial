// Scalability of a Node.js application refers to its ability to handle increasing workload on the server with a greater number of requests received from clients.
// A Node.js application can utilize child processes to address this issue.
// A child process is a separate instance of the Node.js runtime that can be spawned and managed by the main process.
// Such a spawned child process can perform specific tasks parallel, thereby it improves the overall performance and scalability of the application.

const fs = require('fs');
const child_process = require('child_process');

for(let i=0; i<3; i++) {
    const childprocess = child_process.exec('node child.js '+i,function
        (error, stdout, stderr) {

        if (error) {
            console.log(error.stack);
            console.log('Error code: '+error.code);
            console.log('Signal received: '+error.signal);
        }
        console.log('stdout: ' + stdout);
        console.log('stderr: ' + stderr);
    });

    childprocess.on('exit', function (code) {
        console.log('Child process exited with exit code '+code);
    });
}


// Spawn method
// child_process.spawn method launches a new process with a given command.
for(let i=0; i<3; i++) {
    const childprocess = child_process.spawn('node', ['child.js', i]);

    childprocess.stdout.on('data', function (data) {
        console.log('stdout: ' + data);
    });

    childprocess.on('exit', function (code) {
        console.log('Child process exited with exit code '+code);
    });
}

// The fork() Method
// child_process.fork method is a special case of spawn() to create Node processes. It has the following syntax −
for(let i=0; i<3; i++) {
    const childprocess = child_process.fork("child.js", [i]);

    childprocess.on('close', function (code) {
        console.log('child process exited with code ' + code);
    });
}