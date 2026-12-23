const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}
document.querySelectorAll('.category').forEach(category => {
  category.addEventListener('toggle', () => {
    if (category.open) {
      document.querySelectorAll('.category').forEach(other => {
        if (other !== category) other.open = false;
      });
    }
  });
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
