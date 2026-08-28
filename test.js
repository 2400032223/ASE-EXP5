const assert = require("assert");

function greet(name) {
    return "Hello " + name;
}

assert.strictEqual(greet("Jaswitha"), "Hello Jaswitha");

console.log("All tests passed!");