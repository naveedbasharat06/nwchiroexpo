const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('max-h-0');
  menu.classList.toggle('max-h-[500px]');
});
