/* ===== Cartinhas do Felipe =====
   Edite à vontade! Cada cartinha abre quando a Julia junta a quantidade de estrelas indicada.
   Use {nome} para o nome da princesa (por padrão, Julia). Quebre parágrafos com \n\n.

   CASAL.inicio: coloque a data em que vocês começaram a namorar no formato 'AAAA-MM-DD'
   (ex.: '2025-02-14') e a tela inicial passa a mostrar "Juntos há X dias".  */
self.CASAL = { inicio: null };

self.CARTINHAS = [
  { estrelas: 0, titulo: 'Bem-vinda ao seu mundo',
    texto: 'Oi, {nome}!\n\nEste jogo foi feito inteirinho para você. Cada fase, cada bichinho e cada estrelinha nasceram pensando no seu sorriso.\n\nEspero que você se divirta jogando tanto quanto eu me diverti criando.\n\nCom todo o meu amor,\nFelipe 💖' },
  { estrelas: 60, titulo: 'Você é mais forte do que imagina',
    texto: '{nome}, quando uma fase parecer difícil demais, lembra: você sempre dá um jeito de passar.\n\nNo jogo e na vida, eu admiro muito a sua coragem.\n\nEstou sempre torcendo por você. 💪✨' },
  { estrelas: 150, titulo: 'Seu sorriso',
    texto: 'Tem muita coisa bonita neste mundo, mas o seu sorriso continua sendo a minha preferida.\n\nSe este jogo te arrancou uma risada hoje, então já valeu cada linha de código. 😊' },
  { estrelas: 300, titulo: 'Obrigado por existir na minha vida',
    texto: 'Obrigado por ser paciente comigo, por me ouvir e por tornar os meus dias mais leves.\n\nDe todas as aventuras, a minha favorita é a que eu vivo ao seu lado. 🌸' },
  { estrelas: 500, titulo: 'Vale-abraço',
    texto: '🎟️ VALE UM ABRAÇO APERTADO\n\nPode usar quando quiser, quantas vezes quiser, sem prazo de validade.\n\nÉ só me mostrar esta cartinha. 🤗' },
  { estrelas: 800, titulo: 'Pequenos momentos',
    texto: 'Eu guardo com carinho os momentos pequenos: uma mensagem, uma risada, um olhar.\n\nSão eles que fazem tudo ter graça.\n\nObrigado por criar tantos comigo, {nome}. 💫' },
  { estrelas: 1200, titulo: 'Vale-filme',
    texto: '🎟️ VALE UMA SESSÃO DE FILME\n\nVocê escolhe o filme, eu levo a pipoca e a gente fica juntinho.\n\nPode resgatar quando quiser! 🍿' },
  { estrelas: 1700, titulo: 'Quando o dia pesar',
    texto: 'Se um dia estiver pesado, abre este jogo, respira fundo e lembra que você não está sozinha.\n\nEu estou aqui. Sempre.\n\nE se precisar de colo, é só falar. 🫶' },
  { estrelas: 2300, titulo: 'Vale-jantar',
    texto: '🎟️ VALE UM JANTAR ESPECIAL\n\nO lugar você escolhe. O resto é por minha conta.\n\nSó não vale escolher comida que eu não consigo pagar. 😂🍝' },
  { estrelas: 3000, titulo: 'Nosso futuro',
    texto: 'Eu penso muito em tudo que ainda vamos viver juntos: viagens, conquistas, jantares, risadas.\n\nSe depender de mim, vai ser uma história linda, {nome}. 🌈' },
  { estrelas: 4000, titulo: 'A princesa de verdade',
    texto: 'No jogo você é uma princesa com coroa e varinha mágica.\n\nNa vida real, você é a princesa do meu coração, sem precisar de coroa nenhuma.\n\nTe amo muito. 👑💖' },
  { estrelas: 5500, titulo: 'Um segredo final',
    texto: 'Se você chegou até aqui, é porque jogou muito, e eu fico feliz demais com isso.\n\n🎁 Como prêmio, você ganhou um pedido: pode pedir UMA coisa (dentro do possível 😅) e eu realizo.\n\nMostra esta cartinha para resgatar! 💝' },
];
