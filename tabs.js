// ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК
const tabBtns = document.querySelectorAll('.tab-btn');
const panes = document.querySelectorAll('.tab-pane');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active-pane'));
        btn.classList.add('active');
        const activePane = document.getElementById(tabId);
        if (activePane) activePane.classList.add('active-pane');
    });
});