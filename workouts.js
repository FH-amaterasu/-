// Загрузка сохранённых данных тренировок
function getWorkoutsData() {
    const saved = localStorage.getItem('fitpath_workouts');
    if (saved) {
        return JSON.parse(saved);
    }
    return workoutDatabase;
}

// РЕНДЕРИНГ ПРОГРАММ ТРЕНИРОВОК
function renderWorkouts() {
    const container = document.getElementById('workoutsContainer');
    if (!container) return;

    const workoutsData = getWorkoutsData();

    container.innerHTML = '';

    for (const [key, program] of Object.entries(workoutsData)) {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-program', key);
        card.innerHTML = `
            <i class="fas ${program.icon}"></i>
            <h3>${program.name}</h3>
            <p>${program.description}</p>
        `;
        card.addEventListener('click', () => openQuestionnaire(key, program.name));
        container.appendChild(card);
    }
}

// ... остальной код workouts.js остаётся без изменений, но в openQuestionnaire тоже нужно использовать актуальные данные

let selectedProgramId = null;

function openQuestionnaire(programId, programName) {
    selectedProgramId = programId;
    document.getElementById('modalTitle').innerHTML = `Анкета: ${programName}`;
    document.getElementById('questionnaireModal').classList.add('active');
}

// Обновляем получение программы в обработчике анкеты
document.getElementById('questionnaireForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const age = document.getElementById('age').value;
    const gender = document.getElementById('gender').value;
    const fitnessLevel = document.getElementById('fitnessLevel').value;
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    const diseases = document.getElementById('diseases').value;

    if (!age || !gender || !fitnessLevel || !height || !weight) {
        alert('Заполните все обязательные поля');
        return;
    }

    const workoutsData = getWorkoutsData();
    const program = workoutsData[selectedProgramId];

    if (program) {
        let programHTML = `<p style="margin-bottom: 1rem;">${program.description}</p>`;
        programHTML += `<p><strong>Ваши данные:</strong> ${age} лет, ${gender === 'male' ? 'Мужчина' : 'Женщина'}, ${fitnessLevel === 'beginner' ? 'Новичок' : fitnessLevel === 'intermediate' ? 'Средний уровень' : 'Продвинутый'}, рост ${height} см, вес ${weight} кг</p>`;
        if (diseases) {
            programHTML += `<p style="color: #ef4444;"><strong>Внимание:</strong> Указаны ограничения: ${diseases}. Рекомендуется проконсультироваться с врачом.</p>`;
        }
        programHTML += `<div class="workout-program">`;

        program.workouts.forEach(workout => {
            programHTML += `
                <div class="workout-day">
                    <strong>${workout.day}</strong>
                    <ul class="exercise-list">
                        ${workout.exercises.map(ex => `<li>${ex}</li>`).join('')}
                    </ul>
                </div>
            `;
        });

        programHTML += `</div>`;

        document.getElementById('programTitle').innerHTML = program.name;
        document.getElementById('programContent').innerHTML = programHTML;

        document.getElementById('questionnaireModal').classList.remove('active');
        document.getElementById('programModal').classList.add('active');

        document.getElementById('questionnaireForm').reset();
    }
});

document.querySelector('.close-modal').addEventListener('click', () => {
    document.getElementById('questionnaireModal').classList.remove('active');
});
document.querySelector('.close-program').addEventListener('click', () => {
    document.getElementById('programModal').classList.remove('active');
});

document.addEventListener('DOMContentLoaded', () => {
    renderWorkouts();
});