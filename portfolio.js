'use strict';

const menu = document.querySelector('nav');
const toggle = document.querySelector('.burger');
const navLinks = [...menu.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.hash));

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (menu.classList.contains('open') && !toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header') && menu.classList.contains('open')) setMenu(false);
});
window.matchMedia('(max-width: 48rem)').addEventListener('change', () => setMenu(false));

function highlightSection() {
  const top = document.querySelector('header').offsetHeight + 22;
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  let active = 0;
  sections.forEach((section, i) => {
    if (end || section.getBoundingClientRect().top <= top) active = i;
  });
  navLinks.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, {passive:true});
window.addEventListener('resize', highlightSection);
window.addEventListener('load', highlightSection);
highlightSection();

// Exemplos concretos de uso em vez de uma pontuação de proficiência.
const examples = {
  java: 'Em Java, pratiquei orientação a objetos no Sistema RH e usei listas, conjuntos e filas para organizar a busca do Raziel.',
  postgresql: 'No Raziel, uso o PostgreSQL para guardar registros de estudo e consultar as relações entre eles com SQL.',
  jdbc: 'Usei JDBC para conectar o código Java do Raziel ao PostgreSQL. Com PreparedStatement e ResultSet, pratiquei o envio de consultas e a leitura de resultados.',
  maven: 'Uso Maven no Raziel para gerenciar as dependências do projeto Java.',
  git: 'Uso Git para registrar mudanças em commits, comparar alterações e consultar o histórico dos meus projetos.',
  github: 'Uso o GitHub para manter repositórios pessoais e comecei a praticar colaboração em um projeto com outro desenvolvedor.'
};
const techButtons = document.querySelectorAll('[data-tech]');
const usage = document.querySelector('#uso');
function showTech(button) {
  const show = button && button.getAttribute('aria-expanded') !== 'true';
  techButtons.forEach(item => item.setAttribute('aria-expanded', String(Boolean(show && item === button))));
  usage.hidden = !show;
  usage.querySelector('p').textContent = show ? examples[button.dataset.tech] : '';
}
techButtons.forEach(button => button.addEventListener('click', () => showTech(button)));
usage.querySelector('button').addEventListener('click', () => {
  document.querySelector('[data-tech][aria-expanded="true"]').focus({preventScroll:true});
  showTech(null);
});

const modal = document.querySelector('#detalhes');
const modalText = modal.querySelector('.modal-text');
const descriptions = [
  '1 registro. Apenas Java, o ponto de partida.',
  '3 registros. A busca chega a Collections e JDBC, que têm ligação direta com Java.',
  '7 registros. A partir de Collections, a busca alcança List e Set. A partir de JDBC, alcança Connection e ResultSet.'
];
function highlightDepth() {
  const depth = Number(modal.querySelector('input:checked').value);
  modal.querySelectorAll('[data-level]').forEach(node => {
    node.classList.toggle('on', Number(node.dataset.level) <= depth);
  });
  modal.querySelector('.result').textContent = descriptions[depth];
}
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const template = document.getElementById(button.dataset.project);
    modalText.replaceChildren(template.content.cloneNode(true));
    if (button.dataset.project === 'raziel') {
      modalText.querySelector('fieldset').addEventListener('change', highlightDepth);
      highlightDepth();
    }
    modal.showModal();
    modal.scrollTop = 0;
  });
});
modal.querySelector('button').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  if (event.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom) modal.close();
});
