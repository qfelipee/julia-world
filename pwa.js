/* ===== PWA: instalar no celular e atualizar o jogo =====
   Carregado depois do game.js (usa $, ia, show, st, toMenu). */
(() => {
  const VERSAO = self.JW_VERSAO || '?';
  const standalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
  const ua = navigator.userAgent || '';
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  let deferred = null, reg = null, esperando = null, aplicando = false;

  $('ver').textContent = 'Versão ' + VERSAO;

  /* ---------- instalar ---------- */
  function mostraBotoes() {
    const ja = standalone();
    $('b-inst2').style.display = ja ? 'none' : '';
    $('b-inst').style.display = ja ? 'none' : '';
  }
  mostraBotoes();

  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; mostraBotoes(); });
  addEventListener('appinstalled', () => { deferred = null; $('b-inst2').style.display = 'none'; $('b-inst').style.display = 'none'; if (st === 'inst') toMenu(); });

  function passos() {
    const caixa = (t, lista) => '<h3>' + t + '</h3><ol>' + lista.map((x) => '<li>' + x + '</li>').join('') + '</ol>';
    const iphone = caixa('📱 iPhone / iPad (Safari)', ['Abra este jogo no <b>Safari</b> (não funciona pelo Chrome do iPhone).', 'Toque no botão <b>Compartilhar</b> (o quadradinho com a setinha ⬆️, embaixo na tela).', 'Role e toque em <b>Adicionar à Tela de Início</b>.', 'Toque em <b>Adicionar</b>. Pronto: o ícone da Julia World aparece na tela! 👑']);
    const droid = caixa('🤖 Android (Chrome)', ['Toque no botão <b>Instalar agora</b> aqui embaixo, se ele aparecer.', 'Ou toque nos <b>três pontinhos ⋮</b> do Chrome.', 'Escolha <b>Instalar app</b> (ou Adicionar à tela inicial).', 'Confirme. O jogo vira um app, funciona sem internet e abre em tela cheia! 💖']);
    const pc = caixa('💻 Computador (Chrome ou Edge)', ['Olhe o final da barra de endereço: aparece um ícone de <b>instalar</b> (um monitor com uma setinha).', 'Clique nele e depois em <b>Instalar</b>.', 'O jogo abre em uma janela própria, como um programa.']);
    const ordem = ios ? [iphone, droid, pc] : android ? [droid, iphone, pc] : [pc, droid, iphone];
    return '<p>Instalar deixa o jogo na sua tela inicial, abre em tela cheia e funciona <b>mesmo sem internet</b>.</p>' + ordem.join('');
  }

  function abrirInstalar() {
    $('inst-corpo').innerHTML = passos();
    $('b-inst-ok').style.display = deferred ? '' : 'none';
    st = 'inst'; show('s-inst');
  }

  async function instalarAgora() {
    if (!deferred) { abrirInstalar(); return; }
    deferred.prompt();
    try { await deferred.userChoice; } catch (_) { /* ignorado */ }
    deferred = null; mostraBotoes();
    if (st === 'inst') toMenu();
  }

  $('b-inst2').onclick = () => { ia(); abrirInstalar(); };
  $('b-inst').onclick = () => { ia(); abrirInstalar(); };
  $('b-inst-ok').onclick = () => { ia(); instalarAgora(); };
  $('b-back9').onclick = toMenu;

  /* ---------- atualizar ---------- */
  function mostraAviso(w) { esperando = w; $('upd').classList.add('on'); }
  function aplicar() {
    if (!esperando) { location.reload(); return; }
    aplicando = true;
    esperando.postMessage('SKIP_WAITING');
    setTimeout(() => { if (aplicando) location.reload(); }, 2500); // reserva, se o navegador não avisar
  }

  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (aplicando) location.reload(); });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => {
      reg = r;
      if (r.waiting && navigator.serviceWorker.controller) mostraAviso(r.waiting);
      r.addEventListener('updatefound', () => {
        const n = r.installing;
        if (n) n.addEventListener('statechange', () => { if (n.state === 'installed' && navigator.serviceWorker.controller) mostraAviso(n); });
      });
      setInterval(() => r.update().catch(() => {}), 30 * 60 * 1000);
    }).catch(() => {});
    document.addEventListener('visibilitychange', () => { if (!document.hidden && reg) reg.update().catch(() => {}); });
  }

  $('b-upd2').onclick = () => { ia(); aplicar(); };

  $('b-upd').onclick = async () => {
    ia();
    const msg = $('ver');
    if (!reg) { msg.textContent = 'Versão ' + VERSAO + ' · a atualização funciona no jogo publicado (https).'; return; }
    msg.textContent = 'Procurando atualização…';
    try { await reg.update(); } catch (_) { msg.textContent = 'Sem internet agora. Versão ' + VERSAO + '.'; return; }
    await new Promise((r) => setTimeout(r, 1500));
    if (reg.waiting || esperando) { msg.textContent = 'Versão nova encontrada! Atualizando…'; mostraAviso(reg.waiting || esperando); aplicar(); }
    else msg.textContent = 'Você já está na versão mais nova 💖 (' + VERSAO + ')';
  };
})();
