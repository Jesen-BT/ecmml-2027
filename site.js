'use strict';

const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu.hidden = false;
menu.parentElement.classList.add('enhanced');
const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
nav.addEventListener('click', closeMenu);
document.addEventListener('click', event => {
  if (!menu.parentElement.contains(event.target)) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!menu.parentElement.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

const anchors = [...nav.querySelectorAll('a[href^="#"]')];
const sections = anchors.map(a => document.querySelector(a.hash));
function showCurrent() {
  const threshold = Math.min(164, Math.max(115, innerHeight * 0.2));
  let i = sections.reduce((last, s, n) => s.getBoundingClientRect().top <= threshold ? n : last, 0);
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) i = sections.length - 1;
  if (i === 1 && document.querySelector('#scope').getBoundingClientRect().top <= document.querySelector('.masthead').offsetHeight + 10) i = 0;
  anchors.forEach((a, n) => {
    if (n === i) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', showCurrent, {passive:true});
addEventListener('resize', showCurrent);
showCurrent();

const copy = document.querySelector('#copy-title');
copy.hidden = false;
let timer;
copy.addEventListener('click', async () => {
  const name = document.querySelector('#topic-name');
  const label = copy.querySelector('span');
  try {
    await navigator.clipboard.writeText(name.textContent);
    label.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(name);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = 'Title selected';
  }
  clearTimeout(timer);
  timer = setTimeout(() => { label.textContent = 'Copy title'; }, 3000);
});

let closedAtPrint = [];
addEventListener('beforeprint', () => {
  closedAtPrint = [...document.querySelectorAll('details:not([open])')];
  closedAtPrint.forEach(item => { item.open = true; });
});
addEventListener('afterprint', () => {
  closedAtPrint.forEach(item => { item.open = false; });
});
