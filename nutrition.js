// РЕНДЕРИНГ ПИТАНИЯ
function renderNutrition() {
    const container = document.getElementById('nutritionContainer');
    if (!container) return;

    // Получаем данные из localStorage или из исходных
    let nutritionData;
    const saved = localStorage.getItem('fitpath_nutrition');

    if (saved && saved !== 'undefined') {
        try {
            nutritionData = JSON.parse(saved);
        } catch(e) {
            nutritionData = nutritionDatabase;
        }
    } else {
        nutritionData = nutritionDatabase;
    }

    // Проверяем, что данные есть
    if (!nutritionData || Object.keys(nutritionData).length === 0) {
        container.innerHTML = '<p style="color: #ef4444;">Нет данных о питании. Добавьте их в разделе "Управление".</p>';
        return;
    }

    container.innerHTML = '';

    for (const [key, plan] of Object.entries(nutritionData)) {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.cursor = 'default';

        let mealsHtml = '';
        if (plan.meals && plan.meals.length > 0) {
            mealsHtml = plan.meals.map(m => `<p><strong>${m.meal}:</strong> ${m.foods.join(', ')}</p>`).join('');
        } else {
            mealsHtml = '<p>Нет приёмов пищи</p>';
        }

        card.innerHTML = `
            <i class="fas fa-utensils"></i>
            <h3>${plan.name || 'Без названия'}</h3>
            ${mealsHtml}
        `;
        container.appendChild(card);
    }
}

// Запускаем рендер при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    renderNutrition();
});