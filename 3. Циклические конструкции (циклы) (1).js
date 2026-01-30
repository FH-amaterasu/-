for (let i = 1; i <= 5; i++) {
    console.log(i);
}

let i = 1;

while (i <= 3) {
    console.log(i);
    i++;
}


let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 3);



let person = {
    name: "Иван",
    age: 30,
    city: "Москва"
};

for (let key in person) {
    console.log(key + ": " + person[key]);
}



et слово = "привет";

for (let буква of слово) {
    console.log(буква);
}

