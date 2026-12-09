/* ===== Novidades da v2: Corrida Encantada e Cartinhas =====
   Este arquivo usa as funções do game.js (ctx, st, gm, txt, glow, star, heart, endScr...).
   Ele é carregado DEPOIS do game.js, por isso tudo já existe aqui. */

/* ------------------------------------------------------------------ */
/* 🦄 CORRIDA ENCANTADA: corrida sem fim. Toque/Espaço para pular (2x = pulo duplo) */
/* ------------------------------------------------------------------ */
let RU = {};
const RU_GY = H - 44; // altura do chão (pés da princesa)

function runStart() {
  gm = 'run';
  const ti = Math.floor(Math.random() * 12);
  L = build(ti, 1); th = TH[ti]; mkCloud();
  RU = { x: 190, y: RU_GY, vy: 0, on: true, jumps: 0, hold: false, lives: 3, dist: 0, stars: 0, sc: 0, time: 0,
         spd: 5, obs: [], items: [], cool: 140, hit: 0, fire: 0, wk: 0, combo: 0, cmax: 0 };
  parts = []; pops = []; st = 'play'; show(''); setMus(2); toast('Pule os obstáculos e junte estrelas!');
}

function runJump() {
  const r = RU;
  if (st !== 'play' || gm !== 'run') return;
  if (r.jumps < 2) { r.vy = r.jumps === 0 ? -14.2 : -12.4; r.jumps++; r.on = false; r.hold = true; sfx(r.jumps === 1 ? 'jump' : 'dj'); emit(r.x, RU_GY, 6, { c: ['#fff', '#ffd23f'], v: 2, l: 18, s: 3 }); }
}

function runSpawn() {
  const r = RU, k = Math.random();
  const base = 960 + 40; // nasce fora da tela, à direita
  if (k < .5) { // cristal baixo + arco de estrelas
    r.obs.push({ k: 'c', x: base, w: 34, h: 38 });
    for (let i = 0; i < 5; i++) r.items.push({ k: 's', x: base - 70 + i * 36, y: RU_GY - 40 - Math.sin(i / 4 * Math.PI) * 88 });
  } else if (k < .72) { // cristal alto: pede pulo duplo
    r.obs.push({ k: 't', x: base, w: 34, h: 78 });
    for (let i = 0; i < 4; i++) r.items.push({ k: 's', x: base - 40 + i * 34, y: RU_GY - 150 + (i % 2) * 14 });
  } else if (k < .9) { // gosma voadora (cuidado ao pular)
    r.obs.push({ k: 'f', x: base, w: 34, h: 30, y: RU_GY - 92 });
    for (let i = 0; i < 3; i++) r.items.push({ k: 's', x: base + 90 + i * 34, y: RU_GY - 30 });
  } else { // dois cristais seguidos
    r.obs.push({ k: 'c', x: base, w: 34, h: 38 }, { k: 'c', x: base + 78, w: 34, h: 38 });
    r.items.push({ k: 'g', x: base + 40, y: RU_GY - 150 });
  }
  const q = Math.random();
  if (q < .08) r.items.push({ k: 'h', x: base + 150, y: RU_GY - 70 });
  else if (q < .15) r.items.push({ k: 'o', x: base + 150, y: RU_GY - 70 });
  r.cool = Math.max(70, 130 - r.time / 70) + Math.random() * 60;
}

function runUpd() {
  t++;
  const r = RU;
  if (mt > 0) mt--;
  r.time++; if (r.hit > 0) r.hit--; if (r.fire > 0) r.fire--;
  r.spd = Math.min(11, 5 + r.time / 520);
  r.dist += r.spd; r.sc = Math.floor(r.dist / 12) + r.stars * 10;
  r.wk += .34;
  // pulo (segurar = mais alto) e gravidade
  if (!r.hold && r.vy < -6) r.vy = -6;
  r.vy += .74; r.y += r.vy;
  if (r.y >= RU_GY) { if (!r.on) emit(r.x, RU_GY, 5, { c: ['#fff'], v: 1.6, l: 14, s: 3 }); r.y = RU_GY; r.vy = 0; r.on = true; r.jumps = 0; } else r.on = false;
  // geracao
  r.cool -= r.spd; if (r.cool <= 0) runSpawn();
  const box = { x: r.x - 14, y: r.y - 58, w: 28, h: 56 };
  for (let i = r.obs.length - 1; i >= 0; i--) {
    const o = r.obs[i]; o.x -= r.spd;
    const oy = o.k === 'f' ? o.y : RU_GY - o.h;
    if (!r.hit && hit(box, { x: o.x + 4, y: oy + 4, w: o.w - 8, h: o.h - 4 })) {
      r.lives--; r.hit = 70; r.combo = 0; shake = 10; sfx('hit'); emit(o.x, oy, 14, { c: ['#c060ff', '#fff'], v: 3, l: 30 });
      r.obs.splice(i, 1);
      if (r.lives <= 0) { runEnd(); return; }
      continue;
    }
    if (o.x < -80) r.obs.splice(i, 1);
  }
  for (let i = r.items.length - 1; i >= 0; i--) {
    const it = r.items[i]; it.x -= r.spd;
    if (r.fire > 0 && Math.abs(it.x - r.x) < 190) { it.x += (r.x - it.x) * .12; it.y += ((r.y - 30) - it.y) * .12; }
    if (Math.abs(it.x - r.x) < 30 && Math.abs(it.y - (r.y - 30)) < 40) {
      r.items.splice(i, 1);
      if (it.k === 'h') { if (r.lives < 5) r.lives++; sfx('heart'); pop(it.x, it.y, '+1 vida', '#ff9ab8'); }
      else if (it.k === 'o') { r.fire = 300; sfx('orb'); pop(it.x, it.y, 'Super ímã!', '#ffb03a'); }
      else { r.combo++; r.cmax = Math.max(r.cmax, r.combo); const p = it.k === 'g' ? 5 : 1; r.stars += p; S.coins += p; sfx('star'); pop(it.x, it.y, '+' + p * 10, '#ffd23f'); emit(it.x, it.y, 5, { c: ['#ffd23f', '#fff'], sh: 's', v: 2.2, g: .03, l: 22, s: 3 }); }
      continue;
    }
    if (it.x < -40) r.items.splice(i, 1);
  }
}

function runEnd() {
  const r = RU;
  if (st === 'over') return;
  st = 'over'; sfx('over'); setMus(-1);
  const rw = r.stars + Math.floor(r.sc / 150);
  wallet += rw; S.run = Math.max(S.run || 0, r.sc); save();
  endScr('Que corrida linda!', 'Pontos: <b>' + r.sc + '</b> · estrelas: <b>' + r.stars + '</b> · distância: <b>' + Math.floor(r.dist / 30) + ' m</b><br>Recorde: ' + S.run + ' · +' + rw + ' ★ na carteira',
    [['Correr de novo', runStart], ['Modos', toModes, 1]]);
}

function runCrystal(x, w, h, c) {
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x + w / 2, RU_GY + 2, w * .7, 5, 0, 0, 7); ctx.fill();
  glow(x + w / 2, RU_GY - h / 2, h * .9, '200,120,255', .35);
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, RU_GY); ctx.lineTo(x + w * .18, RU_GY - h * .72); ctx.lineTo(x + w / 2, RU_GY - h); ctx.lineTo(x + w * .82, RU_GY - h * .72); ctx.lineTo(x + w, RU_GY); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(x + w * .3, RU_GY - 4); ctx.lineTo(x + w * .34, RU_GY - h * .7); ctx.lineTo(x + w / 2, RU_GY - h * .92); ctx.lineTo(x + w * .46, RU_GY - 4); ctx.closePath(); ctx.fill();
}

function runDraw() {
  const r = RU; cam = r.dist * .45; drawBG();
  ctx.fillStyle = lgv(H - 46, H, th.gr[0], th.gr[3]); ctx.fillRect(0, H - 46, W, 46);
  ctx.fillStyle = 'rgba(255,255,255,.18)';
  for (let i = 0; i < 14; i++) { const x = ((i * 83 - r.dist) % W + W) % W; ctx.fillRect(x, H - 40 + (i % 3) * 9, 26, 3); }
  for (const o of r.obs) {
    if (o.k === 'f') { glow(o.x + 17, o.y + 15, 26, '160,60,255', .45); circ(o.x + 17, o.y + 15, 16, '#5a1a8a'); circ(o.x + 11, o.y + 12, 4, '#fff'); circ(o.x + 23, o.y + 12, 4, '#fff'); circ(o.x + 11, o.y + 12, 2, '#1a0a22'); circ(o.x + 23, o.y + 12, 2, '#1a0a22'); ctx.fillStyle = 'rgba(200,160,255,.7)'; ctx.beginPath(); ctx.ellipse(o.x + 4, o.y + 8 + Math.sin(t * .4) * 4, 9, 4, -.5, 0, 7); ctx.ellipse(o.x + 30, o.y + 8 + Math.sin(t * .4) * 4, 9, 4, .5, 0, 7); ctx.fill(); }
    else runCrystal(o.x, o.w, o.h, o.k === 't' ? '#8a5cf0' : '#b070ff');
  }
  for (const it of r.items) {
    if (it.k === 's') { glow(it.x, it.y, 18, '255,220,80', .4); star(it.x, it.y, 12, '#e0a800'); star(it.x, it.y, 9, '#ffd23f'); }
    else if (it.k === 'g') { glow(it.x, it.y, 32, '255,230,120', .6); star(it.x, it.y, 21, '#e0a800'); star(it.x, it.y, 17, '#fff0a0'); }
    else if (it.k === 'o') orbDraw(it.x, it.y);
    else { glow(it.x, it.y, 22, '255,60,110', .4); heart(it.x, it.y, 14, '#ff2d6f'); }
  }
  if (r.fire > 0) glow(r.x, r.y - 40, 90, '255,150,40', .3);
  if (!(r.hit > 0 && Math.floor(t / 4) % 2)) {
    ctx.save(); ctx.translate(r.x, r.y); ctx.scale(1.3, 1.3);
    drawPrincess(cpal(sel), 1, { ph: r.wk, run: r.on ? 1 : 0, air: !r.on, vy: r.vy, atk: 0, hx: -2, hy: 0, wp: 1, wc: FCS()[r.fire > 0 ? 2 : 0] });
    ctx.restore();
  }
  petDraw(r.x - 62, r.y - 46);
  drawParts(); drawWx(); ctx.fillStyle = VG; ctx.fillRect(0, 0, W, H);
  pnl(10, 10, 196, 40); for (let i = 0; i < 5; i++) heart(32 + i * 34, 30, 12, i < r.lives ? '#ff3b72' : 'rgba(255,255,255,.28)');
  pnl(W / 2 - 110, 10, 220, 36); txt(r.sc + ' pts', W / 2, 36, 20, '#fff');
  pnl(W - 150, 10, 140, 36); star(W - 126, 28, 11, '#ffd23f'); txt('× ' + r.stars, W - 106, 36, 20, '#fff', 'left');
  if (r.combo > 2) txt('Combo x' + r.combo, W / 2, 80, 22, '#ff9ad0', 'center', 4);
  if (mt > 0) { ctx.globalAlpha = Math.min(1, mt / 30); txt(msg, W / 2, 150, msg.length < 26 ? 34 : 24, '#fff', 'center', 6); ctx.globalAlpha = 1; }
}

EX.run = { upd: runUpd, draw: runDraw };
EXTRA_MODES.push(() => ['🦄', 'Corrida Encantada', 'Corra sem parar, pule os cristais e junte estrelas.', runStart, 'Recorde: ' + (S.run || 0)]);

cv.addEventListener('pointerdown', () => { if (gm === 'run' && st === 'play') runJump(); });
['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => cv.addEventListener(ev, () => { if (gm === 'run') RU.hold = false; }));
addEventListener('keydown', (e) => {
  if (gm !== 'run' || st !== 'play' || e.repeat || e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  if (k === ' ' || k === 'arrowup' || k === 'w') { e.preventDefault(); runJump(); }
});
addEventListener('keyup', (e) => { if (gm === 'run' && [' ', 'arrowup', 'w'].includes(e.key.toLowerCase())) RU.hold = false; });

/* ------------------------------------------------------------------ */
/* 💌 CARTINHAS DO FELIPE: abrem conforme a Julia junta estrelas        */
/* ------------------------------------------------------------------ */
const cartTotal = () => (S.coins || 0) + (S.rs || 0);
const cartNome = (s) => esc(s).replace(/\{nome\}/g, esc(pname || 'Julia')).replace(/\n/g, '<br>');

function cartAtualiza() {
  const n = CARTINHAS.filter((c) => cartTotal() >= c.estrelas).length;
  const el = $('cn'); if (el) el.textContent = n + '/' + CARTINHAS.length;
  return n;
}

function cartChk() {
  const n = cartAtualiza(), antes = S.cart === undefined ? 1 : S.cart; // a 1a cartinha (0 estrelas) nao vira surpresa
  if (n > antes) {
    for (let i = antes; i < n; i++) { wallet += 5; banner(['cart', '💌', 'Nova cartinha: ' + CARTINHAS[i].titulo, '', 5], 'Cartinha'); }
    sfx('heart'); upW();
  }
  if (S.cart !== n) { S.cart = n; save(); }
}

function cartAbrir() {
  const g = $('cartas'); g.innerHTML = '';
  const total = cartTotal();
  CARTINHAS.forEach((c, i) => {
    const ok = total >= c.estrelas, b = document.createElement('button');
    b.className = 'cartinha' + (ok ? '' : ' lk');
    b.innerHTML = '<b>' + (ok ? '💌' : '🔒') + '</b><span>' + (ok ? esc(c.titulo) : 'Faltam ' + (c.estrelas - total) + ' ★') + '</span>';
    if (ok) b.onclick = () => { ia(); sfx('star'); $('carta').innerHTML = '<h3>' + esc(c.titulo) + '</h3><p>' + cartNome(c.texto) + '</p>'; show('s-ler'); };
    g.appendChild(b);
  });
  $('cartn').textContent = cartAtualiza() + '/' + CARTINHAS.length;
  $('cart-dica').textContent = 'Você tem ' + total + ' ★ no total. Junte estrelas em qualquer modo para abrir as próximas cartinhas.';
  st = 'cart'; show('s-cart');
}

$('b-cart').onclick = () => { ia(); cartAbrir(); };
$('b-back8').onclick = toMenu;
$('b-ler-fecha').onclick = () => { ia(); cartAbrir(); };

const chk0 = chk;
chk = function () { chk0(); cartChk(); };

/* "Juntos há X dias" na tela inicial (se a data estiver preenchida em cartinhas.js) */
function juntosAtualiza() {
  const el = $('juntos'); if (!el) return;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((CASAL && CASAL.inicio) || '');
  if (!m) { el.textContent = ''; return; }
  const ini = new Date(+m[1], +m[2] - 1, +m[3]), hoje = new Date(), dias = Math.floor((new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - ini) / 864e5);
  el.textContent = dias >= 0 ? 'Juntos há ' + dias + ' dias 💕' : '';
}
juntosAtualiza();
document.addEventListener('visibilitychange', () => { if (!document.hidden) juntosAtualiza(); });
cartAtualiza();
