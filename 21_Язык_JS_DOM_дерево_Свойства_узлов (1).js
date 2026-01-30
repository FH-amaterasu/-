// Создаем элемент и текстовый узел
let div = document.createElement('div');
let text = document.createTextNode('Привет мир');

// Проверяем свойства узлов
console.log(div.nodeType);    // 1 (ELEMENT_NODE)       //node.nodeType - тип узла (1 - элемент).
console.log(div.nodeName);    // "DIV"                  //node.nodeName - имя узла.
console.log(text.nodeType);   // 3 (TEXT_NODE)
console.log(text.nodeValue);  // "Привет мир"           //node.nodeValue - значение узла.


