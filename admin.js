// АДМИНИСТРИРОВАНИЕ - РЕДАКТИРОВАНИЕ ТРЕНИРОВОК И ПИТАНИЯ

let currentWorkoutsData = {};
let currentNutritionData = {};

// Загрузка данных из localStorage или из исходных файлов
function loadWorkoutsData() {
    const saved = localStorage.getItem('fitpath_workouts');
    if (saved) {
        currentWorkoutsData = JSON.parse(saved);
    } else {
        currentWorkoutsData = JSON.parse(JSON.stringify(workoutDatabase));
    }
    return currentWorkoutsData;
}

function loadNutritionData() {
    const saved = localStorage.getItem('fitpath_nutrition');
    if (saved && saved !== 'undefined') {
        try {
            const parsed = JSON.parse(saved);
            if (parsed && Object.keys(parsed).length > 0) {
                currentNutritionData = parsed;
                return currentNutritionData;
            }
        } catch(e) {
            console.log('Ошибка парсинга nutrition, используем default');
        }
    }
    // Если в localStorage ничего нет, берём из глобальной переменной
    if (typeof nutritionDatabase !== 'undefined' && nutritionDatabase) {
        currentNutritionData = JSON.parse(JSON.stringify(nutritionDatabase));
    } else {
        // Если и глобальной нет, создаём данные по умолчанию
        currentNutritionData = {
            default: {
                name: "Сбалансированное питание",
                meals: [
                    { meal: "Завтрак", foods: ["Овсянка", "Яйца", "Фрукты"] },
                    { meal: "Обед", foods: ["Курица", "Рис", "Овощи"] },
                    { meal: "Ужин", foods: ["Рыба", "Салат"] }
                ]
            }
        };
    }
    return currentNutritionData;
}

function saveWorkoutsData() {
    localStorage.setItem('fitpath_workouts', JSON.stringify(currentWorkoutsData));
    // Обновляем глобальную переменную для других модулей
    if (typeof window.workoutDatabase !== 'undefined') {
        Object.assign(window.workoutDatabase, currentWorkoutsData);
    }
}

function saveNutritionData() {
    localStorage.setItem('fitpath_nutrition', JSON.stringify(currentNutritionData));
    if (typeof window.nutritionDatabase !== 'undefined') {
        Object.assign(window.nutritionDatabase, currentNutritionData);
    }
}

// Рендер редактора тренировок
function renderWorkoutsEditor() {
    const container = document.getElementById('workoutsEditor');
    if (!container) return;

    const data = loadWorkoutsData();
    let html = '';

    for (const [key, program] of Object.entries(data)) {
        html += `
            <div class="admin-card" data-program="${key}">
                <div class="admin-card-header">
                    <h4>${program.name}</h4>
                    <button class="btn-delete-program" data-key="${key}">Удалить программу</button>
                </div>
                <div class="admin-form-group">
                    <label>Название программы</label>
                    <input type="text" class="program-name" value="${program.name}" data-key="${key}">
                </div>
                <div class="admin-form-group">
                    <label>Иконка (FontAwesome, например fa-running)</label>
                    <input type="text" class="program-icon" value="${program.icon}" data-key="${key}">
                </div>
                <div class="admin-form-group">
                    <label>Описание</label>
                    <textarea class="program-desc" data-key="${key}" rows="2">${program.description}</textarea>
                </div>
                <div class="workouts-days" data-key="${key}">
                    ${renderDaysEditor(program.workouts, key)}
                </div>
                <button class="btn-add-day" data-key="${key}">+ Добавить день тренировки</button>
            </div>
            <hr class="admin-separator">
        `;
    }

    html += `
        <div class="admin-add-program">
            <button class="btn-add-program">+ Добавить новую программу</button>
        </div>
    `;

    container.innerHTML = html;
    attachWorkoutsEditorEvents();
}

function renderDaysEditor(days, programKey) {
    let html = '<h5>Дни тренировок:</h5>';

    days.forEach((day, dayIndex) => {
        html += `
            <div class="day-item" data-day-index="${dayIndex}" data-program="${programKey}">
                <div class="admin-form-group">
                    <label>Название дня</label>
                    <input type="text" class="day-name" value="${day.day}" data-program="${programKey}" data-day="${dayIndex}">
                </div>
                <div class="admin-form-group">
                    <label>Упражнения (каждое с новой строки)</label>
                    <textarea class="day-exercises" data-program="${programKey}" data-day="${dayIndex}" rows="4">${day.exercises.join('\n')}</textarea>
                </div>
                <button class="btn-delete-day" data-program="${programKey}" data-day="${dayIndex}">Удалить день</button>
            </div>
        `;
    });

    return html;
}

// Рендер редактора питания
function renderNutritionEditor() {
    const container = document.getElementById('nutritionEditor');
    if (!container) return;

    const data = loadNutritionData();

    if (!data || Object.keys(data).length === 0) {
        container.innerHTML = '<p style="color: #ef4444;">Нет данных. Добавьте план питания кнопкой ниже.</p>';
        // Добавляем кнопку даже если данных нет
        container.innerHTML += `
            <div class="admin-add-plan">
                <button class="btn-add-plan">+ Добавить новый план питания</button>
            </div>
        `;
        const addBtn = container.querySelector('.btn-add-plan');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                const newId = 'plan_' + Date.now();
                currentNutritionData[newId] = {
                    name: "Новый план питания",
                    meals: [
                        { meal: "Завтрак", foods: ["Блюдо 1", "Блюдо 2"] },
                        { meal: "Обед", foods: ["Блюдо 3", "Блюдо 4"] }
                    ]
                };
                saveNutritionData();
                renderNutritionEditor();
                renderNutrition();
            });
        }
        return;
    }

    let html = '';

    for (const [key, plan] of Object.entries(data)) {
        html += `
            <div class="admin-card" data-plan="${key}">
                <div class="admin-card-header">
                    <h4>${plan.name || 'Без названия'}</h4>
                    <button class="btn-delete-plan" data-key="${key}">Удалить план</button>
                </div>
                <div class="admin-form-group">
                    <label>Название плана</label>
                    <input type="text" class="plan-name" value="${plan.name || ''}" data-key="${key}">
                </div>
                <div class="meals-container" data-key="${key}">
                    ${renderMealsEditor(plan.meals || [], key)}
                </div>
                <button class="btn-add-meal" data-key="${key}">+ Добавить приём пищи</button>
            </div>
            <hr class="admin-separator">
        `;
    }

    html += `
        <div class="admin-add-plan">
            <button class="btn-add-plan">+ Добавить новый план питания</button>
        </div>
    `;

    container.innerHTML = html;
    attachNutritionEditorEvents();
}

function renderMealsEditor(meals, planKey) {
    let html = '<h5>Приёмы пищи:</h5>';

    meals.forEach((meal, mealIndex) => {
        html += `
            <div class="meal-item" data-meal-index="${mealIndex}" data-plan="${planKey}">
                <div class="admin-form-group">
                    <label>Название приёма (Завтрак, Обед и т.д.)</label>
                    <input type="text" class="meal-name" value="${meal.meal}" data-plan="${planKey}" data-meal="${mealIndex}">
                </div>
                <div class="admin-form-group">
                    <label>Блюда (каждое с новой строки)</label>
                    <textarea class="meal-foods" data-plan="${planKey}" data-meal="${mealIndex}" rows="3">${meal.foods.join('\n')}</textarea>
                </div>
                <button class="btn-delete-meal" data-plan="${planKey}" data-meal="${mealIndex}">Удалить приём</button>
            </div>
        `;
    });

    return html;
}

// Обработчики событий для редактора тренировок
function attachWorkoutsEditorEvents() {
    // Изменение названия программы
    document.querySelectorAll('.program-name').forEach(input => {
        input.addEventListener('change', (e) => {
            const key = input.dataset.key;
            if (currentWorkoutsData[key]) {
                currentWorkoutsData[key].name = input.value;
                saveWorkoutsData();
                renderWorkoutsEditor(); // перерисовываем
            }
        });
    });

    // Изменение иконки
    document.querySelectorAll('.program-icon').forEach(input => {
        input.addEventListener('change', (e) => {
            const key = input.dataset.key;
            if (currentWorkoutsData[key]) {
                currentWorkoutsData[key].icon = input.value;
                saveWorkoutsData();
            }
        });
    });

    // Изменение описания
    document.querySelectorAll('.program-desc').forEach(textarea => {
        textarea.addEventListener('change', (e) => {
            const key = textarea.dataset.key;
            if (currentWorkoutsData[key]) {
                currentWorkoutsData[key].description = textarea.value;
                saveWorkoutsData();
            }
        });
    });

    // Изменение названия дня
    document.querySelectorAll('.day-name').forEach(input => {
        input.addEventListener('change', (e) => {
            const programKey = input.dataset.program;
            const dayIndex = parseInt(input.dataset.day);
            if (currentWorkoutsData[programKey] && currentWorkoutsData[programKey].workouts[dayIndex]) {
                currentWorkoutsData[programKey].workouts[dayIndex].day = input.value;
                saveWorkoutsData();
            }
        });
    });

    // Изменение упражнений
    document.querySelectorAll('.day-exercises').forEach(textarea => {
        textarea.addEventListener('change', (e) => {
            const programKey = textarea.dataset.program;
            const dayIndex = parseInt(textarea.dataset.day);
            if (currentWorkoutsData[programKey] && currentWorkoutsData[programKey].workouts[dayIndex]) {
                const exercises = textarea.value.split('\n').filter(line => line.trim());
                currentWorkoutsData[programKey].workouts[dayIndex].exercises = exercises;
                saveWorkoutsData();
            }
        });
    });

    // Удаление дня
    document.querySelectorAll('.btn-delete-day').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const programKey = btn.dataset.program;
            const dayIndex = parseInt(btn.dataset.day);
            if (currentWorkoutsData[programKey]) {
                currentWorkoutsData[programKey].workouts.splice(dayIndex, 1);
                saveWorkoutsData();
                renderWorkoutsEditor();
            }
        });
    });

    // Добавление дня
    document.querySelectorAll('.btn-add-day').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const programKey = btn.dataset.key;
            if (currentWorkoutsData[programKey]) {
                currentWorkoutsData[programKey].workouts.push({
                    day: "Новый день",
                    exercises: ["Новое упражнение"]
                });
                saveWorkoutsData();
                renderWorkoutsEditor();
            }
        });
    });

    // Удаление программы
    document.querySelectorAll('.btn-delete-program').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const key = btn.dataset.key;
            if (confirm(`Удалить программу "${currentWorkoutsData[key]?.name}"?`)) {
                delete currentWorkoutsData[key];
                saveWorkoutsData();
                renderWorkoutsEditor();
            }
        });
    });

    // Добавление программы
    const addProgramBtn = document.querySelector('.btn-add-program');
    if (addProgramBtn) {
        addProgramBtn.addEventListener('click', () => {
            const newId = 'program_' + Date.now();
            currentWorkoutsData[newId] = {
                id: newId,
                name: "Новая программа",
                icon: "fa-dumbbell",
                description: "Описание новой программы",
                workouts: [
                    { day: "День 1", exercises: ["Упражнение 1", "Упражнение 2"] }
                ]
            };
            saveWorkoutsData();
            renderWorkoutsEditor();
        });
    }
}

// Обработчики событий для редактора питания
function attachNutritionEditorEvents() {
    // Изменение названия плана
    document.querySelectorAll('.plan-name').forEach(input => {
        input.addEventListener('change', (e) => {
            const key = input.dataset.key;
            if (currentNutritionData[key]) {
                currentNutritionData[key].name = input.value;
                saveNutritionData();
                renderNutritionEditor();
            }
        });
    });

    // Изменение названия приёма
    document.querySelectorAll('.meal-name').forEach(input => {
        input.addEventListener('change', (e) => {
            const planKey = input.dataset.plan;
            const mealIndex = parseInt(input.dataset.meal);
            if (currentNutritionData[planKey] && currentNutritionData[planKey].meals[mealIndex]) {
                currentNutritionData[planKey].meals[mealIndex].meal = input.value;
                saveNutritionData();
            }
        });
    });

    // Изменение блюд
    document.querySelectorAll('.meal-foods').forEach(textarea => {
        textarea.addEventListener('change', (e) => {
            const planKey = textarea.dataset.plan;
            const mealIndex = parseInt(textarea.dataset.meal);
            if (currentNutritionData[planKey] && currentNutritionData[planKey].meals[mealIndex]) {
                const foods = textarea.value.split('\n').filter(line => line.trim());
                currentNutritionData[planKey].meals[mealIndex].foods = foods;
                saveNutritionData();
            }
        });
    });

    // Удаление приёма
    document.querySelectorAll('.btn-delete-meal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planKey = btn.dataset.plan;
            const mealIndex = parseInt(btn.dataset.meal);
            if (currentNutritionData[planKey]) {
                currentNutritionData[planKey].meals.splice(mealIndex, 1);
                saveNutritionData();
                renderNutritionEditor();
            }
        });
    });

    // Добавление приёма
    document.querySelectorAll('.btn-add-meal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planKey = btn.dataset.key;
            if (currentNutritionData[planKey]) {
                currentNutritionData[planKey].meals.push({
                    meal: "Новый приём",
                    foods: ["Новое блюдо"]
                });
                saveNutritionData();
                renderNutritionEditor();
            }
        });
    });

    // Удаление плана
    document.querySelectorAll('.btn-delete-plan').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const key = btn.dataset.key;
            if (confirm(`Удалить план "${currentNutritionData[key]?.name}"?`)) {
                delete currentNutritionData[key];
                saveNutritionData();
                renderNutritionEditor();
            }
        });
    });

    // Добавление плана
    const addPlanBtn = document.querySelector('.btn-add-plan');
    if (addPlanBtn) {
        addPlanBtn.addEventListener('click', () => {
            const newId = 'plan_' + Date.now();
            currentNutritionData[newId] = {
                name: "Новый план питания",
                meals: [
                    { meal: "Завтрак", foods: ["Блюдо 1", "Блюдо 2"] },
                    { meal: "Обед", foods: ["Блюдо 3", "Блюдо 4"] }
                ]
            };
            saveNutritionData();
            renderNutritionEditor();
        });
    }
}

// Обновление отображения на вкладках после изменений
function refreshAllDisplays() {
    if (typeof renderWorkouts === 'function') renderWorkouts();
    if (typeof renderNutrition === 'function') renderNutrition();
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderWorkoutsEditor();
    renderNutritionEditor();

    // Обновляем глобальные данные для других модулей
    loadWorkoutsData();
    loadNutritionData();

    // Сохраняем в глобальные переменные для других скриптов
    if (typeof window.workoutDatabase !== 'undefined') {
        Object.assign(window.workoutDatabase, currentWorkoutsData);
    }
    if (typeof window.nutritionDatabase !== 'undefined') {
        Object.assign(window.nutritionDatabase, currentNutritionData);
    }
});