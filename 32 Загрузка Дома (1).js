document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM загружен, можно работать с элементами');

    let button = document.getElementById('myButton');


    loadInitialData();
});


window.addEventListener('load', () => {
    console.log('Страница полностью загружена');


    let preloader = document.getElementById('preloader');


    startAnimations();
});

function loadInitialData() {

    console.log('Загружаем данные...');
}

function startAnimations() {

    console.log('Запускаем анимации...');
}