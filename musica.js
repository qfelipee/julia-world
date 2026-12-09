/* ===== Minha música =====
   A pessoa escolhe um arquivo de áudio (mp3, m4a...) que JÁ tem no aparelho. O arquivo fica guardado só
   neste aparelho (IndexedDB) e toca no lugar da música do jogo. Nada é enviado para a internet, e o jogo
   não distribui nenhuma música de terceiros. */
(() => {
  const audio = new Audio(); audio.loop = true; audio.preload = 'auto';
  let tem = false, nome = '', url = null;

  const abrir = () => new Promise((ok, err) => { const r = indexedDB.open('jw-musica', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => err(r.error); });
  const ler = async () => { try { const db = await abrir(); return await new Promise((ok) => { const q = db.transaction('k').objectStore('k').get('minha'); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); } catch (_) { return null; } };
  const gravar = async (v) => { const db = await abrir(); return new Promise((ok, err) => { const t = db.transaction('k', 'readwrite'); t.objectStore('k').put(v, 'minha'); t.oncomplete = ok; t.onerror = () => err(t.error); }); };
  const apagar = async () => { try { const db = await abrir(); db.transaction('k', 'readwrite').objectStore('k').delete('minha'); } catch (_) { /* ignorado */ } };

  const limpaNome = (n) => (n || 'Minha música').replace(/\.[a-z0-9]{2,5}$/i, '');
  function carregar(blob, n) { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); audio.src = url; nome = limpaNome(n); tem = true; }

  function sync() {
    if (!tem) return;
    const tocar = !!S.mine && !mute && !document.hidden;
    audio.volume = Math.max(0, Math.min(1, vol.m));
    if (tocar && audio.paused) audio.play().catch(() => {}); // só funciona depois de um toque na tela
    else if (!tocar && !audio.paused) audio.pause();
  }
  setInterval(sync, 400);

  // trocar a música pelo seletor (ou pelo botão 🎵) volta a usar as músicas do jogo
  const setPick0 = setPick;
  setPick = function (v) { S.mine = 0; setPick0(v); musOpcao(); sync(); };

  const musUI0 = musUI;
  musUI = function () {
    musUI0(); musOpcao();
    const s = $('msel'), antigo = s.onchange;
    s.onchange = () => { if (s.value === 'mine') { S.mine = 1; setPick0(-1); save(); musOpcao(); sync(); noteMsg('Tocando: ' + nome); } else antigo(); };
  };

  function musOpcao() {
    const s = $('msel'); if (!s) return;
    const velha = s.querySelector('option[value="mine"]'); if (velha) velha.remove();
    if (tem) { const op = document.createElement('option'); op.value = 'mine'; op.textContent = '🎶 ' + (nome.length > 26 ? nome.slice(0, 25) + '…' : nome); s.appendChild(op); }
    if (tem && S.mine) s.value = 'mine';
    $('b-minha-x').style.display = tem ? '' : 'none';
    $('b-minha').textContent = tem ? '🎶 Trocar música…' : '🎶 Minha música…';
  }

  $('b-minha').onclick = () => { ia(); $('f-minha').click(); };
  $('f-minha').onchange = async (e) => {
    const f = e.target.files && e.target.files[0]; e.target.value = '';
    if (!f) return;
    if (!/^audio\//.test(f.type) && !/\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(f.name)) { noteMsg('Esse arquivo não parece uma música 😅'); return; }
    try { await gravar({ blob: f, nome: f.name }); } catch (_) { noteMsg('Não deu para guardar a música neste aparelho'); return; }
    carregar(f, f.name); S.mine = 1; setPick0(-1); save(); musOpcao(); sync(); noteMsg('Tocando: ' + nome);
  };
  $('b-minha-x').onclick = async () => { ia(); await apagar(); tem = false; audio.pause(); audio.removeAttribute('src'); if (url) { URL.revokeObjectURL(url); url = null; } S.mine = 0; setPick0('auto'); save(); musOpcao(); noteMsg('Voltou para as músicas do jogo'); };

  ler().then((r) => { if (r && r.blob) { carregar(r.blob, r.nome); musOpcao(); if (S.mine) { setPick0(-1); } } });
})();
