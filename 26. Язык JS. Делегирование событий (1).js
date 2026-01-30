<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Делегирование событий</title>
</head>
<body>
    <div id="container">
        <button class="button">Кнопка 1</button>
        <button class="button">Кнопка 2</button>
        <button class="button">Кнопка 3</button>
    </div>

    <script>
        document.addEventListener('click', function(event) {
            if (event.target.matches('.button')) {
                alert('Нажата кнопка: ' + event.target.textContent);
            }
        });
    </script>
</body>
</html>