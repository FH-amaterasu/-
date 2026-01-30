function greet(name, callback) {
    console.log('привет,' + name);
    callback();
}
function sayGoodbye() {
    console.log('пока!');
}
greet('алексей', sayGoodbye);
