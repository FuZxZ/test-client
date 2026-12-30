'use strict';
const all = selector => [...document.querySelectorAll(selector)];
const get = selector => document.querySelector(selector);
const screenshot = get('#screen');
function choose(group, chosen) {
  for (const button of group) button.setAttribute('aria-pressed',String(button===chosen));
}
for (const item of all('[data-preview]')) {
  item.addEventListener('click', () => {
    choose(all('[data-preview]'), item);
    screenshot.src = 'assets/'+item.dataset.preview+'.png';
    screenshot.alt = 'Test VPN. Тема «'+item.title+'». Названия серверов и пинг приведены для примера.';
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && screenshot.animate) {
      screenshot.animate([{opacity:.7,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
    }
  });
}
for (const item of all('[data-mode]')) {
  item.addEventListener('click', () => {
    choose(all('[data-mode]'), item);
    const mode = item.dataset.mode;
    for (const p of all('[data-copy]')) p.hidden = p.dataset.copy !== mode;
    get('.route').dataset.route = mode;
    get('#scope').textContent = mode === 'tun' ? 'Приложения' : 'Браузер';
    get('#gateway').textContent = mode === 'tun' ? 'Туннель' : 'Прокси';
  });
}
const menu = get('#navigation');
const burger = get('.burger');
function showMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open',open);
}
burger.addEventListener('click',()=>showMenu(!menu.classList.contains('open')));
document.addEventListener('click', e=>{ if (!burger.contains(e.target)) showMenu(false); });
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && menu.classList.contains('open')) {
    showMenu(false);
    burger.focus();
  }
});
const copy = get('#copy-button');
const hash = get('#digest');
let timer;
copy.addEventListener('click',async ()=>{
  clearTimeout(timer);
  const text = copy.querySelector('span');
  try {
    await navigator.clipboard.writeText(hash.textContent.trim());
    text.textContent = 'Скопировано';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(hash);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    text.textContent = 'Выделено для копирования';
  }
  timer = setTimeout(()=>text.textContent='Скопировать',3000);
});
