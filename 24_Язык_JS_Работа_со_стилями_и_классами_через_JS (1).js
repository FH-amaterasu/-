<!DOCTYPE html>
<html>
<head>
    <title>Работа со стилями и классами</title>
    <style>
        .bold {
            font-weight: bold;
        }
        .italic {
            font-style: italic;
        }
        .hidden {
            display: none;
        }
        .custom-style {
            font-size: 24px;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div id="text">АZOOOOOOOOOOV!</div>
    <button onclick="changeStyle()">Изменить стиль</button>
    <button onclick="toggleClass()">Переключить класс</button>
    <button onclick="hideElement()">Скрыть/Показать</button>

    <script>
        function changeStyle() {
            const element = document.getElementById('text');
            element.classList.toggle('custom-style');
        }

        function toggleClass() {
            const element = document.getElementById('text');
            element.classList.toggle('bold');
            element.classList.toggle('italic');
        }

        function hideElement() {
            const element = document.getElementById('text');
            element.classList.toggle('hidden');
        }
    </script>
</body>
</html>