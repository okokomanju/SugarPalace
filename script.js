// ハンバーガーメニューの開閉
const hamburger = document.getElementById('js-hamburger');
const nav = document.getElementById('js-nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    // 三本線を「×」にするアニメーション
    hamburger.classList.toggle('is-active');
});

// スクロール時のふわっとした演出などが必要な場合はここに追加