let numbers = [1, 2, 3, 4, 5];
let users = [
    { name: 'анна', age: 25 },
    { name: 'леха', age: 30 },
    { name: 'олежа', age: 20 }
];

numbers.forEach(num => console.log(num * 2));

let doubled = numbers.map(num => num * 2);
console.log(doubled);

let even = numbers.filter(num => num % 2 === 0);
console.log(even);

let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum);