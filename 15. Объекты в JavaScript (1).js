let person = {
    name: 'олежа',
    age: 30,
    city: 'московия'
};

console.log(person.name);
console.log(person['age']);

for (let key in person) {
    console.log(key + ': ' + person[key]);
}