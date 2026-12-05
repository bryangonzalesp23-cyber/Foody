export function setupMenu() {
  const btnHome = document.querySelector('#btn-home');
  const menu = document.querySelector('#menu');

  if (!btnHome || !menu) return;

  btnHome.addEventListener('click', () => {
    menu.classList.toggle('-translate-x-full');
    menu.classList.toggle('translate-x-0');
  });
}