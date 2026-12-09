/* ===== Tela inicial v3: "Castelo ao entardecer" =====
   Cena desenhada no canvas (céu, castelo, lanternas, pétalas e a princesa escolhida).
   O menu (botões) é HTML por cima, em index.html. Carregado depois do game.js. */

let SKY_T = null;

function tCastelo(cx, by, s, T) {
  const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(cx + x * s, by + y * s, w * s, h * s); };
  const tri = (a, b, c, d, e, f, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx + a * s, by + b * s); ctx.lineTo(cx + c * s, by + d * s); ctx.lineTo(cx + e * s, by + f * s); ctx.fill(); };
  // brilho do pôr do sol atrás
  glow(cx, by - 150 * s, 250 * s, '255,170,150', .35);
  // muralha e ameias
  R(-130, -72, 260, 72, '#3a1668');
  for (let i = 0; i < 13; i++) R(-130 + i * 20, -86, 12, 14, '#3a1668');
  // torres laterais com telhado rosa
  R(-142, -170, 46, 170, '#47197a'); R(96, -170, 46, 170, '#47197a');
  tri(-150, -170, -119, -246, -88, -170, '#e0408e'); tri(88, -170, 119, -246, 150, -170, '#e0408e');
  // torre central
  R(-38, -222, 76, 222, '#561f90'); tri(-48, -222, 0, -330, 48, -222, '#ff5aa8');
  tri(-48, -222, -20, -222, -34, -250, '#c42b78');
  // bandeirinhas ao vento
  for (const [fx, fy] of [[0, -330], [-119, -246], [119, -246]]) {
    ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx + fx * s, by + fy * s); ctx.lineTo(cx + fx * s, by + (fy - 36) * s); ctx.stroke();
    ctx.fillStyle = '#ffd23f'; ctx.beginPath(); const y0 = by + (fy - 36) * s, w = Math.sin(T * .08 + fx) * 3;
    ctx.moveTo(cx + fx * s, y0); ctx.quadraticCurveTo(cx + fx * s + 14 * s, y0 + w, cx + fx * s + 30 * s, y0 + 8 * s + w); ctx.lineTo(cx + fx * s, y0 + 16 * s); ctx.fill();
  }
  // janelas acesas
  const luz = (x, y, w, h) => { glow(cx + (x + w / 2) * s, by + (y + h / 2) * s, 26 * s, '255,215,110', .5); R(x, y, w, h, '#ffd76a'); R(x + w / 2 - 1, y, 2, h, '#c98a2a'); };
  luz(-12, -190, 24, 40); luz(-12, -130, 24, 34); luz(-126, -130, 14, 28); luz(112, -130, 14, 28); luz(-126, -80, 14, 22); luz(112, -80, 14, 22);
  // portão em arco
  R(-20, -50, 40, 50, '#1b0a38'); ctx.fillStyle = '#1b0a38'; ctx.beginPath(); ctx.arc(cx, by - 50 * s, 20 * s, Math.PI, 0); ctx.fill();
  glow(cx, by - 18 * s, 22 * s, '255,200,120', .35);
}

function tColina(base, amp, f, ph, cor, vel) {
  ctx.fillStyle = cor; ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) ctx.lineTo(x, base + Math.sin(x * f + ph + t * vel) * amp + Math.sin(x * f * 2.3 + ph * 2) * amp * .35);
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
}

function drawTitle() {
  const T = t;
  if (!SKY_T) {
    SKY_T = ctx.createLinearGradient(0, 0, 0, H);
    [[0, '#1b0b46'], [.34, '#5a1f88'], [.58, '#d84f92'], [.78, '#ff9a86'], [1, '#ffd8a2']].forEach(([o, c]) => SKY_T.addColorStop(o, c));
  }
  ctx.fillStyle = SKY_T; ctx.fillRect(0, 0, W, H);

  // estrelas que piscam
  for (let i = 0; i < 90; i++) {
    const x = hs(i) * W, y = hs(i + 90) * H * .52, a = .25 + .75 * (.5 + .5 * Math.sin(T * .045 + i * 1.7));
    ctx.fillStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')'; const r = .7 + hs(i + 200) * 1.3; ctx.fillRect(x, y, r, r);
  }
  // sol baixo atrás do castelo
  glow(790, 330, 300, '255,170,140', .5); ctx.fillStyle = '#fff0c8'; ctx.beginPath(); ctx.arc(790, 335, 44, 0, 7); ctx.fill();

  // nuvens macias
  for (let i = 0; i < 6; i++) {
    const x = ((i * 230 + T * (.12 + i * .03)) % (W + 360)) - 180, y = 70 + i * 52 + Math.sin(T * .01 + i) * 4;
    ctx.fillStyle = 'rgba(255,200,230,' + (.16 + (i % 3) * .05).toFixed(2) + ')';
    ctx.beginPath(); ctx.ellipse(x, y, 90, 18, 0, 0, 7); ctx.ellipse(x + 46, y - 12, 56, 17, 0, 0, 7); ctx.ellipse(x - 50, y - 6, 46, 14, 0, 0, 7); ctx.fill();
  }

  // colinas ao fundo e o castelo
  tColina(392, 16, .006, 0, '#7a2a96', .003);
  tCastelo(790, 436, 1.05, T);
  tColina(436, 14, .008, 2, '#4a1a72', .004);

  // lanternas e corações subindo
  for (let i = 0; i < 16; i++) {
    const sp = .28 + hs(i) * .4, y = H - ((T * sp + hs(i + 7) * (H + 80)) % (H + 80)) + 20, x = hs(i + 300) * W + Math.sin(T * .02 + i) * 14, k = i % 4 === 0;
    if (x < 470 && i % 2) continue; // menos enfeite atrás do menu
    glow(x, y, 20, k ? '255,120,170' : '255,210,120', .5);
    if (k) heart(x, y, 6, '#ff9ac8'); else { ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.roundRect(x - 4, y - 6, 8, 12, 3); ctx.fill(); }
  }

  // colina da frente
  tColina(474, 10, .01, 5, '#2b0f4c', .006);
  ctx.strokeStyle = 'rgba(255,170,215,.45)'; ctx.lineWidth = 2;
  for (let i = 0; i < 42; i++) { const x = i * 24 + 6, y = 484 + hs(i) * 50, b = Math.sin(T * .05 + i) * 3; ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.quadraticCurveTo(x + b, y, x + b * 1.6, y - 8 - hs(i + 5) * 6); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { const x = 40 + i * 110 + hs(i + 50) * 40, y = 500 + hs(i + 60) * 30; ctx.fillStyle = i % 2 ? '#ffe36a' : '#ff9ac8'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }

  // a princesa (a que foi escolhida) com o bichinho
  const px = 640, py = 484, br = Math.sin(T * .05);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(px, py + 2, 54, 10, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(px, py + br * .8); ctx.scale(2.2, 2.2 + br * .006);
  drawPrincess(cpal(sel), 1, { ph: 0, run: 0, hx: -3 + Math.sin(T * .05) * 2.4, hy: Math.sin(T * .07) * 1.5, wp: 1, wc: FCS()[0] });
  ctx.restore();
  petDraw(px - 86, py - 52);
  for (let i = 0; i < 6; i++) { const a = T * .04 + i * 1.05, r = 22 + (i % 3) * 14, x = px + 58 + Math.cos(a) * r, y = py - 160 + Math.sin(a * 1.3) * r * .8; star(x, y, 3 + (i % 2) * 2, i % 2 ? '#fff6c0' : '#ffd23f'); }

  // pétalas caindo na frente de tudo
  for (let i = 0; i < 22; i++) {
    const y = (i * 61 + T * (.7 + hs(i) * .9)) % (H + 30) - 15, x = ((i * 173 + Math.sin(T * .02 + i) * 40) % W + W) % W;
    ctx.fillStyle = i % 3 ? 'rgba(255,196,226,.85)' : 'rgba(255,240,200,.8)';
    ctx.beginPath(); ctx.ellipse(x, y, 5, 2.6, T * .03 + i, 0, 7); ctx.fill();
  }

  // sombra suave à esquerda, para o menu ficar legível
  const v = ctx.createLinearGradient(0, 0, W * .66, 0); v.addColorStop(0, 'rgba(20,4,44,.78)'); v.addColorStop(1, 'rgba(20,4,44,0)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W * .66, H);
  ctx.fillStyle = VG; ctx.fillRect(0, 0, W, H);
}
