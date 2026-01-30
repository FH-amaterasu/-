let calculator = {
    a: 0,
    b: 0,

    setValues: function (x, y) {
        this.a = x;
        this.b = y;
    },

    sum: function () {
        return this.a + this.b;
    }
};

calculator.setValues(5, 3);
console.log(calculator.sum());

function Person(name, age) {
    this.name = name;
    this.age = age;
}

let person1 = new Person('�', 25);
console.log(person1.name);
console.log(person1.age);
