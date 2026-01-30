document.body.innerHTML = `
<div id="area" style="width:200px;height:100px;border:1px solid black;padding:10px;">
    Наведи сюда
</div>
<p id="info"></p>
`;

let area = document.getElementById('area');
let info = document.getElementById('info');

area.onmouseover = function () {
    this.style.background = 'lightgreen';
    info.textContent = 'Курсор над элементом';
};

area.onmouseout = function () {
    this.style.background = '';
    info.textContent = 'Курсор ушел';
};