// АВТОРИЗАЦИЯ
function getUsers() {
    const users = localStorage.getItem('gymUsers');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('gymUsers', JSON.stringify(users));
}

function register(login, password) {
    const users = getUsers();
    if (users.find(user => user.login === login)) {
        return { success: false, message: 'Пользователь с таким логином уже существует' };
    }
    users.push({ login: login, password: password });
    saveUsers(users);
    return { success: true, message: 'Аккаунт создан! Теперь войдите.' };
}

function login(login, password) {
    const users = getUsers();
    const user = users.find(user => user.login === login && user.password === password);
    if (user) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', login);
        return { success: true };
    }
    return { success: false, message: 'Неверный логин или пароль' };
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    location.reload();
}

// Элементы страницы
const loginPage = document.getElementById('loginPage');
const mainPage = document.getElementById('mainPage');

function showMainPage() {
    loginPage.style.display = 'none';
    mainPage.classList.add('active');
}

function showLoginPage() {
    loginPage.style.display = 'flex';
    mainPage.classList.remove('active');
}

// Переключение между входом и регистрацией
const loginContainer = document.getElementById('loginFormContainer');
const registerContainer = document.getElementById('registerFormContainer');
const showLoginBtn = document.getElementById('showLoginBtn');
const showRegisterBtn = document.getElementById('showRegisterBtn');

showLoginBtn.addEventListener('click', () => {
    showLoginBtn.classList.add('active');
    showRegisterBtn.classList.remove('active');
    loginContainer.classList.remove('hidden');
    registerContainer.classList.add('hidden');
    document.getElementById('loginMessage').innerText = '';
    document.getElementById('registerMessage').innerText = '';
});

showRegisterBtn.addEventListener('click', () => {
    showRegisterBtn.classList.add('active');
    showLoginBtn.classList.remove('active');
    registerContainer.classList.remove('hidden');
    loginContainer.classList.add('hidden');
    document.getElementById('loginMessage').innerText = '';
    document.getElementById('registerMessage').innerText = '';
});

// Обработка форм
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const result = login(username, password);
    if (result.success) {
        showMainPage();
    } else {
        document.getElementById('loginMessage').innerText = result.message;
    }
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    if (username === "" || password === "") {
        document.getElementById('registerMessage').innerText = "Заполни все поля";
        return;
    }
    const result = register(username, password);
    const msgDiv = document.getElementById('registerMessage');
    msgDiv.innerText = result.message;
    if (result.success) {
        setTimeout(() => {
            showLoginBtn.click();
            document.getElementById('loginUsername').value = username;
            document.getElementById('loginPassword').value = "";
            msgDiv.innerText = "";
        }, 1200);
    }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
    logout();
});

// Проверка авторизации
if (localStorage.getItem('isLoggedIn') === 'true') {
    showMainPage();
} else {
    showLoginPage();
}