< !DOCTYPE html >
    <html>
        <body>

            <input type="text" id="myInput" placeholder="Пишите здесь...">
                <p id="keyResult"></p>

                <script>
// Получаем элементы
                    let input = document.getElementById('myInput');
                    let result = document.getElementById('keyResult');

                    // Следим за нажатиями
                    input.addEventListener('keydown', function(e) {
                        // Показываем нажатую клавишу
                        result.textContent = 'Нажата клавиша: ' + e.key;

                    // Если нажат Enter
                    if (e.key === 'Enter') {
                        alert('Вы написали: ' + this.value);
                    this.value = '';
    }
});
                </script>

        </body>
    </html>