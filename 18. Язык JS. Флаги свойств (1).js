let config = {};

// Свойство только для чтения
Object.defineProperty(config, 'apiKey', {       
  value: 'secret_key_123',
  writable: false,                              //writable (можно изменять),
  enumerable: false,                            //enumerable (видно в циклах),
  configurable: false                           //configurable (можно удалять и менять флаги)
});

console.log(config.apiKey); // "secret_key_123"
config.apiKey = 'new_key';  // не изменится (в strict mode - ошибка)

// Проверка видимости
for(let key in config) {
  console.log(key); // ничего не выведет
}
                                              //Object.defineProperty(obj, 'id', {writable: false, value: 1}) - создает неизменяемое свойство.