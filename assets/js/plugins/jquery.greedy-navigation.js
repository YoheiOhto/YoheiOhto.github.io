// Keep the visible links in document order as the header changes width.
const navigation = document.querySelector('#site-nav');
const menuButton = navigation.querySelector('.menu-toggle');
const visible = navigation.querySelector('.visible-links');
const overflow = navigation.querySelector('.hidden-links');
const themeItem = navigation.querySelector('#theme-toggle');

function updateNav() {
  themeItem.before(...overflow.children);
  menuButton.classList.add('hidden');
  if (visible.offsetWidth > navigation.clientWidth) {
    menuButton.classList.remove('hidden');
    const available = navigation.clientWidth - menuButton.offsetWidth - 12;
    while (visible.offsetWidth > available) {
      const item = themeItem.previousElementSibling;
      if (!item || item.classList.contains('persist')) break;
      overflow.prepend(item);
    }
  } else {
    setOpen(menuButton, overflow, false);
  }
  document.body.style.paddingTop = document.querySelector('.masthead').offsetHeight + 'px';
}

function setOpen(button, panel, open) {
  button.setAttribute('aria-expanded', String(open));
  button.classList.toggle('close', open);
  panel.classList.toggle('is-open', open);
}

function bindDisclosure(button) {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';
  button.addEventListener('click', () => {
    setOpen(button, panel, !isOpen());
    if (panel === overflow && isOpen()) panel.querySelector('a')?.focus();
  });
  function dismiss(event) {
    if (isOpen() && !button.contains(event.target) && !panel.contains(event.target)) {
      setOpen(button, panel, false);
    }
  }
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(button, panel, false);
      button.focus();
    }
  });
}

document.querySelectorAll('.menu-toggle, .author__urls-wrapper button').forEach(bindDisclosure);
document.documentElement.classList.replace('no-js', 'js');
updateNav();
window.addEventListener('resize', updateNav);
document.fonts.ready.then(updateNav);
