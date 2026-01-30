<!DOCTYPE html>
<html>
<head><title>Код 1: if...else</title></head>
<body>
<script>
    //Специальные методы для чтения и записи свойств. Выглядят как обычные свойства, но при обращении вызывают функции.

let user = {
  firstName: "",
  lastName: "",

  // Геттер для полного имени
  get fullName() {                                    //get - для чтения
    return `${this.firstName} ${this.lastName}`;
  },

  // Сеттер с валидацией
  set fullName(value) {                              //set - для записи
    if (typeof value !== 'string') {
      throw new Error("Имя должно быть строкой");
    }
    let parts = value.split(" ");
    if (parts.length !== 2) {
      throw new Error("Введите имя и фамилию через пробел");
    }
    this.firstName = parts[0];
    this.lastName = parts[1];
  }
};

user.fullName = "Иван Петров";
console.log(user.fullName);      // "Иван Петров"
console.log(user.firstName);     // "Иван"
// user.fullName = "ОдинАргумент"; // Ошибка!
    </script>
</body>
</html>