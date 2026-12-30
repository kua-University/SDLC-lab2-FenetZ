// Cleaned-up versions of messy-add.js and say-hello-original.js

function add(a, b) {
    return a + b;
}

function sayHello(name) {
    console.log("Hello, " + name);
}

// Calling the functions means they are "used", and lets you see them work.
sayHello("Student");
console.log("2 + 3 = " + add(2, 3));
