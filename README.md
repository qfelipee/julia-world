# 👑 Julia World

Jogo feito só com **HTML, CSS e JavaScript puro** (sem backend, sem bibliotecas). Funciona no navegador e pode ser instalado como app (PWA), inclusive offline.

## Tela inicial
Castelo ao entardecer, desenhado no próprio jogo: céu estrelado, lanternas subindo, pétalas e a princesa que você escolheu ao lado do castelo. O menu virou um painel de atalhos (Princesa, Bichinhos, Loja, Conquistas, Cartinhas, Baú, Config e Ajuda). O arquivo da cena é `titulo.js`.

## Modos de jogo
- 🏰 **Aventura**: 12 fases de plataforma (campo, floresta, praia, deserto, caverna, neve, vulcão, nuvens, pântano, cidade de doces, ruínas e galáxia), 4 chefes e fogo mágico limitado pelas bolinhas de fogo coletadas.
- 💥 **Arena Mágica**: sobreviva a ondas de monstros, escolha upgrades e use a Nova.
- 💎 **Cristais Mágicos**: quebra-cabeça de 3 em linha com combos e gemas especiais.
- 🃏 **Memória Mágica**: ache os pares de cartas; a grade cresce a cada nível.
- ⭐ **Chuva de Estrelas**: pegue estrelas caindo em 45 segundos e desvie das gosmas.
- 🧚 **Voo da Fada**: toque para voar entre os cristais e junte estrelas.
- 🐍 **Cobrinha Mágica**: coma estrelas, cresça e desvie dos cristais.
- 🦄 **Corrida Encantada** (novo): corra sem parar, pule os cristais (toque ou Espaço, 2x = pulo duplo), desvie das gosmas voadoras e junte estrelas, corações e o super ímã.

## Música própria 🎶
Em **Config → Minha música…** a Julia escolhe uma música que já tem no aparelho (mp3, m4a...). O arquivo fica guardado só nesse aparelho e toca no lugar da música do jogo; o jogo não inclui nem envia nenhuma música de terceiros.

## Cartinhas do Felipe 💌 (novo)
Botão na tela inicial. Cada cartinha abre quando a Julia junta mais estrelas, em qualquer modo, e a abertura vem com um aviso e um presentinho de ★. Os textos ficam em **`cartinhas.js`**: edite à vontade (use `{nome}` para o nome da princesa). Nesse mesmo arquivo, preencha `CASAL.inicio` com a data do início do namoro (`'AAAA-MM-DD'`) para a tela inicial mostrar "Juntos há X dias".

## Cantinhos (botões na tela inicial)
- 🎀 **Cantinho da Princesa**: cuide da sua princesa como num bichinho virtual. Dê comidinha, banho, hora de dormir, dance com ela e troque de roupa no guarda-roupa. As necessidades baixam com o tempo, até quando você está fora.
- 🐾 **Cantinho dos Bichinhos**: adote e cuide dos animaizinhos (comida preferida, carinho, bolinha, soneca), dê nome a eles e leve um para as aventuras.
- 🔊 A princesa e cada bichinho têm voz e sons próprios, gerados no navegador (sem arquivos de áudio).

## Visual e música
- Bonecas com sombreamento realista (olhos, cílios, lábios, cabelo brilhante, dobras do vestido e sapatos com brilho).
- Bichinhos desenhados e animados (piscam, balançam o rabo, mastigam, dormem), iguais em qualquer aparelho.
- Quarto e jardim com luz do dia e da noite conforme o horário.
- **Escolha da música de fundo**: em *Config* (lista com 17 faixas, modo automático ou sem música) ou no botão 🎵 abaixo do jogo, que troca a faixa na hora.

## Extras
Três princesas com nome personalizado, loja com mais de 80 itens (vestidos, cabelos, coroas, acessórios, sapatos, varinhas, rastros, cores de fogo e bichinhos), 32 conquistas, missões diárias, baú diário, tela de ajuda, bônus diário com sequência, configurações de volume, tela cheia, suporte a controle e progresso salvo no navegador.

## Controles
| Ação | Teclado | Celular |
|---|---|---|
| Andar | Setas ou A/D | Botões ◀ ▶ |
| Pular / Dash | Espaço | Pular / Dash |
| Fogo / Nova | F (ou X, Z) | 🔥 Fogo / 💥 Nova |
| Pausa / Som | P / M | ⏸ / 🔊 |

Na Arena, no celular, arraste o dedo na tela para mover. Nos Cristais, toque ou arraste as gemas.

## Instalar e atualizar (PWA)
- **📲 Instalar no celular**: botão na tela inicial (e em Config). Mostra o passo a passo para iPhone (Safari), Android (Chrome) e computador, e no Android/Chrome tem o botão **Instalar agora**.
- **🔄 Atualizar**: quando há versão nova publicada, aparece o aviso "Tem uma versão nova do Julia World!" com o botão **Atualizar**. Também dá para tocar em **Buscar atualização** em Config. O jogo funciona offline.

## Como publicar uma atualização (Vercel)
1. Mude o jogo.
2. Troque a versão em **`version.js`** (ex.: `2.0.0` → `2.0.1`). É o único lugar: o `sw.js` e o jogo leem esse arquivo.
3. `git add`, `git commit` e `git push`: a Vercel publica sozinha, e quem já tem o jogo vê o aviso de atualização.

Também funciona no GitHub Pages (envie tudo para a raiz e ative Pages em Settings).

## Arquivos
- `index.html`: telas e botões · `styles.css`: visual · `game.js`: o jogo (modos, loja, cantinhos)
- `titulo.js`: cena da tela inicial · `musica.js`: Minha música
- `extras.js`: Corrida Encantada e Cartinhas · `cartinhas.js`: textos das cartinhas (edite aqui)
- `pwa.js`: instalar e atualizar · `sw.js` + `version.js`: offline e versão
- `manifest.webmanifest`, `icon*.png`, `icon.svg`, `apple-touch-icon.png`: instalação e ícones
