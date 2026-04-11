// ПРОГРЕСС (будет позже)
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('progressContainer');
    if (container) {
        container.innerHTML = `
            <div class="card" style="cursor: default;">
                <i class="fas fa-chart-line"></i>
                <h3>Функция в разработке</h3>
                <p>Скоро здесь появится отслеживание прогресса: графики веса, дневник тренировок и многое другое.</p>
            </div>
        `;
    }
});