/* ===== 公共脚本（云卡 / 融合共用） ===== */
// 页面标识，由各 HTML 通过 data-page-key 属性提供
var PAGE_KEY = document.body.getAttribute('data-page-key') || 'default';
var STORAGE_KEY = 'webproject_' + PAGE_KEY;
/* ----- 表格行操作 ----- */
function addRow() {
    var tbody = document.querySelector('#planTable tbody');
    var lastRow = tbody.lastElementChild;
    var clone = lastRow.cloneNode(true);
    clone.querySelectorAll('[contenteditable]').forEach(function (c) { c.textContent = ''; });
    tbody.appendChild(clone);
    saveState();
}
function insertRow(btn) {
    var tr = btn.closest('tr');
    var clone = tr.cloneNode(true);
    clone.querySelectorAll('[contenteditable]').forEach(function (c) { c.textContent = ''; });
    tr.after(clone);
    saveState();
}
function insertRowAbove(btn) {
    var tr = btn.closest('tr');
    var clone = tr.cloneNode(true);
    clone.querySelectorAll('[contenteditable]').forEach(function (c) { c.textContent = ''; });
    tr.before(clone);
    saveState();
}
function delRow(btn) {
    var tr = btn.closest('tr');
    var tbody = tr.parentNode;
    if (tbody.children.length <= 1) { alert('至少保留一行，无法删除'); return; }
    tr.remove();
    saveState();
}
/* ----- localStorage 自动保存 / 恢复 ----- */
var saveTimer = null;
function saveState() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
        var page = document.querySelector('.page');
        if (!page) return;
        localStorage.setItem(STORAGE_KEY, page.innerHTML);
    }, 300);
}
/* ----- Logo 替换 / 调整大小 ----- */
function replaceLogo(el) {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function () {
        var file = input.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (e) {
            var img = el.closest('.logo-wrap').querySelector('img');
            img.src = e.target.result;
            saveState();
        };
        reader.readAsDataURL(file);
    };
    input.click();
}
function adjustLogoSize(input) {
    var wrap = input.closest('.logo-wrap');
    var size = parseInt(input.value) || 56;
    size = Math.max(20, Math.min(200, size));
    input.value = size;
    wrap.style.width = size + 'px';
    wrap.style.height = size + 'px';
    saveState();
}
function restoreState() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    var page = document.querySelector('.page');
    if (!page) return;
    page.innerHTML = saved;
}
function resetState() {
    if (!confirm('确定恢复到初始模板？所有编辑内容将丢失。')) return;
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
}
/* ----- 初始化 ----- */
document.addEventListener('DOMContentLoaded', function () {
    restoreState();
    // 监听所有 contenteditable 元素的输入，自动保存
    document.addEventListener('input', function (e) {
        if (e.target.hasAttribute && e.target.hasAttribute('contenteditable')) {
            saveState();
        }
    });
});
