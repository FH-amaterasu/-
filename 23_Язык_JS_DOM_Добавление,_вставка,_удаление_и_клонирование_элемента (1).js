<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM операции</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 20px auto;
            padding: 20px;
        }
        .container {
            border: 1px solid #ccc;
            padding: 15px;
            margin: 10px 0;
            min-height: 50px;
        }
        button {
            margin: 5px;
            padding: 8px 15px;
        }
        .item {
            background: #f0f0f0;
            padding: 10px;
            margin: 5px 0;
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <h1>JavaScript DOM операции</h1>

    <div class="container" id="mainContainer">
        <h2>Список элементов:</h2>
        <div class="item">Элемент 1</div>
        <div class="item">Элемент 2</div>
    </div>

    <div class="controls">
        <button onclick="addElement()">Добавить элемент</button>
        <button onclick="insertElement()">Вставить элемент</button>
        <button onclick="removeElement()">Удалить элемент</button>
        <button onclick="cloneElement()">Клонировать элемент</button>
    </div>

    <script>
        function addElement() {
            const container = document.getElementById('mainContainer');
            const newItem = document.createElement('div');
            newItem.className = 'item';
            newItem.textContent = 'Новый элемент ' + (document.querySelectorAll('.item').length + 1);
            container.appendChild(newItem);
        }

        function insertElement() {
            const container = document.getElementById('mainContainer');
            const referenceItem = container.querySelector('.item');
            if (referenceItem) {
                const newItem = document.createElement('div');
                newItem.className = 'item';
                newItem.textContent = 'Вставленный элемент';
                container.insertBefore(newItem, referenceItem);
            }
        }

        function removeElement() {
            const container = document.getElementById('mainContainer');
            const lastItem = container.querySelector('.item:last-child');
            if (lastItem) {
                container.removeChild(lastItem);
            }
        }

        function cloneElement() {
            const container = document.getElementById('mainContainer');
            const firstItem = container.querySelector('.item');
            if (firstItem) {
                const clone = firstItem.cloneNode(true);
                clone.textContent = 'Клон ' + (document.querySelectorAll('.item').length + 1);
                container.appendChild(clone);
            }
        }
    </script>
</body>
</html>