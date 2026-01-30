let text = "Hello world! Hello everyone!";

console.log(/hello/i.test(text));

let matches = text.match(/hello/gi);
console.log(matches);

let newText = text.replace(/hello/gi, 'Hi');
console.log(newText);