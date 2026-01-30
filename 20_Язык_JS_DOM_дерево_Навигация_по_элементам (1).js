<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>DOM навигация</title>
  <style>
    button { margin: 5px; padding: 8px; }
    #out { margin-top: 15px; background: #eee; padding: 10px; }
  </style>
</head>
<body>
  <h2>DOM дерево</h2>
  
  <div id="main">
    <div id="el1">Элемент 1</div>
    <div id="el2">Элемент 2</div>
    <div id="el3">Элемент 3</div>
  </div>

  <button onclick="rod()">Родитель</button>
  <button onclick="deti()">Дети</button>
  <button onclick="first()">Первый</button>
  <button onclick="last()">Последний</button>
  <button onclick="next()">Следующий</button>
  <button onclick="prev()">Предыдущий</button>
  <button onclick="ochistit()">Очистить</button>

  <div id="out"></div>

  <script>
    let out = document.getElementById('out');

    function show(msg) {
      out.innerHTML += msg + '<br>';
    }

    function ochistit() {
      out.innerHTML = '';
    }

    function rod() {
      let el = document.getElementById('el2');
      let parent = el.parentElement;
      show('Родитель: ' + parent.tagName);
    }

    function deti() {
      let el = document.getElementById('main');
      let children = el.children;
      show('Детей: ' + children.length);
      for (let i = 0; i < children.length; i++) {
        show(' - ' + children[i].id);
      }
    }

    function first() {
      let el = document.getElementById('main');
      let first = el.firstElementChild;
      show('Первый: ' + first.id);
    }

    function last() {
      let el = document.getElementById('main');
      let last = el.lastElementChild;
      show('Последний: ' + last.id);
    }

    function next() {
      let el = document.getElementById('el2');
      let next = el.nextElementSibling;
      if (next) show('Следующий: ' + next.id);
      else show('нет');
    }

    function prev() {
      let el = document.getElementById('el2');
      let prev = el.previousElementSibling;
      if (prev) show('Предыдущий: ' + prev.id);
      else show('нет');
    }
  </script>
</body>
</html>