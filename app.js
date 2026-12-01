import { INVITE } from './config.js';

const valid = /^https:\/\/(discord\.gg|discord\.com\/invite)\/[\w-]+$/.test(INVITE);
for (const a of document.querySelectorAll('[data-invite]')) {
  if (valid) {
    a.href = INVITE;
    a.rel = 'noopener';
  } else {
    a.textContent = 'Convites em breve';
    a.removeAttribute('href');
    a.setAttribute('aria-disabled', 'true');
  }
}

// Mesma fórmula do bot (src/services/progress.ts).
const xpForLevel = (level) => {
  let total = 0;
  for (let l = 0; l < level; l++) total += 5 * l * l + 50 * l + 100;
  return total;
};
const FORMS = [[50, 'Ápice'], [30, 'Prisma'], [15, 'Face'], [5, 'Aresta'], [1, 'Membro']];
const range = document.getElementById('nivel');
function draw() {
  const n = Number(range.value);
  document.getElementById('n').textContent = n;
  document.getElementById('forma').textContent = FORMS.find(([at]) => n >= at)[1];
  const xp = xpForLevel(n);
  document.getElementById('xp').textContent = `${xp.toLocaleString('pt-BR')} XP, cerca de ${Math.ceil(xp / 20).toLocaleString('pt-BR')} mensagens que pontuam`;
  for (const p of document.querySelectorAll('#facetas polygon')) p.classList.toggle('on', n >= Number(p.dataset.at));
}
range.addEventListener('input', draw);
draw();
