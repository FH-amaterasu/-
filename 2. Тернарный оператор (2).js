let age = 20;

let status;
if (age >= 18) {
    status = "совершеннолетний";
} else {
    status = "несовершеннолетний";
}

let status2 = age >= 18 ? "совершеннолетний" : "несовершеннолетний";

console.log(status);
console.log(status2);