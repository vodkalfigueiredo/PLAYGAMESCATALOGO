/* Lógica da Aplicação - PlayGames Store */

// Banco de Dados de Jogos
const GAMES_DATABASE = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Ação",
    developer: "CD Projekt Red",
    year: 2020,
    price: 129.90,
    ps4Price: 99.90,
    ps5Price: 129.90,
    xboxPrice: 119.90,
    rating: "4.8",
    image: "assets/cyberpunk.png",
    gradient: "linear-gradient(135deg, #ffe600 0%, #000000 100%)",
    desc: "Entre no mundo aberto massivo de Night City como V, um mercenário em busca de um implante único que carrega a chave para a imortalidade. Inclui aprimoramentos para a nova geração."
  },
  {
    id: 2,
    title: "Marvel's Spider-Man 2",
    platform: "ps5",
    genre: "Ação / Aventura",
    developer: "Insomniac Games",
    year: 2023,
    price: 249.90,
    rating: "4.9",
    image: "assets/spiderman2.png",
    gradient: "linear-gradient(135deg, #e50914 0%, #003087 100%)",
    desc: "Os Spiders Peter Parker e Miles Morales estão de volta em uma nova e incrível aventura da aclamada franquia Marvel's Spider-Man. Balance, salte e use as novas Asas de Teia para viajar pela Nova York da Marvel."
  },
  {
    id: 3,
    title: "Elden Ring: Shadow of the Erdtree",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Soulslike",
    developer: "FromSoftware",
    year: 2024,
    price: 199.90,
    ps4Price: 149.90,
    ps5Price: 199.90,
    xboxPrice: 189.90,
    rating: "5.0",
    image: "assets/eldenring.png",
    gradient: "linear-gradient(135deg, #bf953f 0%, #111111 100%)",
    desc: "Uma nova aventura ambientada na Terra das Sombras, cheia de mistérios, masmorras perigosas e novos inimigos, armas e equipamentos. Descubra o lado oculto da história da Erdtree."
  },
  {
    id: 4,
    title: "God of War Ragnarök",
    platform: "ps4/ps5",
    genre: "Ação / Aventura",
    developer: "Santa Monica Studio",
    year: 2022,
    price: 160.00,
    ps4Price: 160.00,
    ps5Price: 160.00,
    rating: "4.9",
    image: "assets/godofwar.png",
    gradient: "linear-gradient(135deg, #0072ce 0%, #151515 100%)",
    desc: "Junte-se a Kratos e Atreus em uma jornada mítica para obter respostas antes que o Ragnarök comece. Juntos, pai e filho devem arriscar tudo ao explorarem cada um dos Nove Reinos."
  },
  {
    id: 5,
    title: "Forza Horizon 5",
    platform: "xbox",
    genre: "Corrida / Simulação",
    developer: "Playground Games",
    year: 2021,
    price: 129.90,
    rating: "4.7",
    image: "assets/forza5.png",
    gradient: "linear-gradient(135deg, #107c10 0%, #ffe600 100%)",
    desc: "Sua aventura Horizon definitiva está esperando! Explore as paisagens vibrantes e em constante evolução do mundo aberto do México, com uma ação de condução ilimitada e divertida em centenas dos melhores carros do mundo."
  },
  {
    id: 6,
    title: "Halo Infinite",
    platform: "xbox",
    genre: "FPS / Ação",
    developer: "344 Industries",
    year: 2021,
    price: 99.90,
    rating: "4.5",
    image: "assets/halo.png",
    gradient: "linear-gradient(135deg, #0e5a1b 0%, #000000 100%)",
    desc: "Quando toda a esperança foi perdida e o destino da humanidade está em jogo, o Master Chief está pronto para enfrentar o inimigo mais implacável que já encarou. Entre na armadura do maior herói da humanidade."
  },
  {
    id: 7,
    title: "Red Dead Redemption 2",
    platform: "ps4/ps5/xbox",
    genre: "Mundo Aberto / Ação",
    developer: "Rockstar Games",
    year: 2018,
    price: 99.90,
    ps4Price: 79.90,
    ps5Price: 99.90,
    xboxPrice: 89.90,
    rating: "4.9",
    image: "assets/reddead2.png",
    gradient: "linear-gradient(135deg, #a80000 0%, #0d0d0d 100%)",
    desc: "Estados Unidos, 1899. O fim da era do velho oeste começou. Depois que um assalto dá terrivelmente errado na cidade de Blackwater, Arthur Morgan e a gangue Van der Linde são forçados a fugir."
  },
  {
    id: 8,
    title: "Starfield",
    platform: "xbox",
    genre: "RPG / Espaço",
    developer: "Bethesda Game Studios",
    year: 2023,
    price: 189.90,
    rating: "4.3",
    image: "assets/starfield.png",
    gradient: "linear-gradient(135deg, #001f3f 0%, #ffffff 100%)",
    desc: "Starfield é o primeiro universo novo em 25 anos da Bethesda Game Studios. Neste RPG para a nova geração ambientado entre as estrelas, crie o personagem que você quiser e explore com liberdade inigualável."
  },
  {
    id: 9,
    title: "Grand Theft Auto V",
    platform: "ps4/ps5/xbox",
    genre: "Mundo Aberto / Ação",
    developer: "Rockstar Games",
    year: 2022,
    price: 120.00,
    ps4Price: 120.00,
    ps5Price: 120.00,
    xboxPrice: 89.90,
    rating: "4.9",
    image: "assets/gtav.png",
    gradient: "linear-gradient(135deg, #0072ce 0%, #003087 100%)",
    desc: "Experimente o aclamado mundo aberto da Rockstar Games. Quando um malandro de rua, um ladrão de bancos aposentado e um psicopata aterrorizante se envolvem com a criminalidade, eles devem realizar golpes ousados para sobreviver em Los Santos."
  },
  {
    id: 10,
    title: "Mortal Kombat 1",
    platform: "ps5/xbox",
    genre: "Luta / Ação",
    developer: "NetherRealm Studios",
    year: 2023,
    price: 229.90,
    ps5Price: 229.90,
    xboxPrice: 229.90,
    rating: "4.7",
    image: "assets/mk1.png",
    gradient: "linear-gradient(135deg, #ff0000 0%, #0000ff 100%)",
    desc: "Descubra um Universo de Mortal Kombat renascido, criado pelo Deus do Fogo Liu Kang. Mortal Kombat 1 inaugura uma nova era da icônica franquia com um novo sistema de combate, modos de jogo e fatalities!"
  },
  {
    id: 11,
    title: "Mortal Kombat X",
    platform: "ps4/ps5/xbox",
    genre: "Luta / Ação",
    developer: "NetherRealm Studios",
    year: 2015,
    price: 59.90,
    ps4Price: 39.90,
    ps5Price: 59.90,
    xboxPrice: 49.90,
    rating: "4.6",
    image: "assets/mkx.png",
    gradient: "linear-gradient(135deg, #000000 0%, #333333 100%)",
    desc: "Mortal Kombat X combina uma apresentação cinematográfica inigualável com uma jogabilidade totalmente nova. Pela primeira vez, os jogadores podem escolher entre múltiplas variações de cada personagem, afetando a estratégia e o estilo de luta."
  },
  {
    id: 12,
    title: "Resident Evil 4",
    platform: "ps4/ps5/xbox",
    genre: "Survival Horror / Ação",
    developer: "Capcom",
    year: 2023,
    price: 165.00,
    ps4Price: 165.00,
    ps5Price: 165.00,
    xboxPrice: 159.90,
    rating: "4.9",
    image: "assets/re4.png",
    gradient: "linear-gradient(135deg, #001f3f 0%, #a80000 100%)",
    desc: "Sobrevivência é apenas o começo. Seis anos após o desastre biológico em Raccoon City, o agente Leon S. Kennedy é enviado para resgatar a filha raptada do presidente dos EUA em uma isolada vila europeia."
  },
  {
    id: 13,
    title: "The Last of Us Part I",
    platform: "ps5",
    genre: "Ação / Aventura",
    developer: "Naughty Dog",
    year: 2022,
    price: 199.90,
    rating: "4.9",
    image: "assets/tlou1.png",
    gradient: "linear-gradient(135deg, #111111 0%, #444444 100%)",
    desc: "Experimente a narrativa emocional e os personagens inesquecíveis em The Last of Us, vencedor de mais de 200 prêmios de Jogo do Ano, totalmente reconstruído para o console PlayStation 5."
  },
  {
    id: 14,
    title: "Microsoft Flight Simulator",
    platform: "ps5/xbox",
    genre: "Simulação / Aviação",
    developer: "Asobo Studio / Xbox Game Studios",
    year: 2024,
    price: 149.90,
    ps5Price: 199.90,
    xboxPrice: 149.90,
    rating: "4.8",
    image: "assets/mfs.png",
    gradient: "linear-gradient(135deg, #00b0ff 0%, #001f3f 100%)",
    desc: "De aviões leves a jatos de fuselagem larga, pilote aeronaves altamente detalhadas e precisas no simulador de voo definitivo. Agora também disponível para PlayStation 5."
  },
  {
    id: 15,
    title: "Gears 5",
    platform: "xbox",
    genre: "Tiro / Ação",
    developer: "The Coalition",
    year: 2019,
    price: 59.90,
    rating: "4.6",
    image: "assets/gears5.png",
    gradient: "linear-gradient(135deg, #8b0000 0%, #111111 100%)",
    desc: "Uma das sagas mais aclamadas dos videogames, Gears está maior do que nunca, com comics, cinco modos empolgantes e a campanha mais profunda até agora."
  },
  {
    id: 16,
    title: "EA Sports FC 24",
    platform: "ps4/ps5/xbox",
    genre: "Esporte / Futebol",
    developer: "EA Sports",
    year: 2023,
    price: 100.00,
    ps4Price: 100.00,
    ps5Price: 100.00,
    xboxPrice: 100.00,
    rating: "4.5",
    image: "assets/fc24.png",
    gradient: "linear-gradient(135deg, #00ff87 0%, #60efff 100%)",
    desc: "EA SPORTS FC 24 traz para você o Jogo de Todo Mundo, a experiência mais autêntica de futebol de todos os tempos com PlayStyles otimizada pela Opta e uma engine Frostbite aprimorada."
  },
  {
    id: 17,
    title: "Hogwarts Legacy",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Mundo Aberto",
    developer: "Avalanche Software",
    year: 2023,
    price: 159.90,
    ps4Price: 129.90,
    ps5Price: 159.90,
    xboxPrice: 149.90,
    rating: "4.8",
    image: "assets/hogwarts.png",
    gradient: "linear-gradient(135deg, #0d1b2a 0%, #e0a96d 100%)",
    desc: "Hogwarts Legacy é um RPG de ação imersivo e de mundo aberto ambientado no mundo apresentado pela primeira vez nos livros do Harry Potter. Agora você pode assumir o controle da ação e ser o centro de sua própria aventura no mundo bruxo."
  },
  {
    id: 18,
    title: "Diablo IV",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Hack 'n' Slash",
    developer: "Blizzard Entertainment",
    year: 2023,
    price: 189.90,
    ps4Price: 159.90,
    ps5Price: 189.90,
    xboxPrice: 179.90,
    rating: "4.7",
    image: "assets/diablo4.png",
    gradient: "linear-gradient(135deg, #660708 0%, #1a0003 100%)",
    desc: "Diablo IV é a experiência definitiva de RPG de ação, trazendo uma quantidade infinita de males para abater, inúmeras habilidades para dominar, masmorras pesadelo e saques lendários."
  },
  {
    id: 19,
    title: "Resident Evil Village",
    platform: "ps4/ps5/xbox",
    genre: "Survival Horror / Ação",
    developer: "Capcom",
    year: 2021,
    price: 89.90,
    ps4Price: 69.90,
    ps5Price: 89.90,
    xboxPrice: 79.90,
    rating: "4.8",
    image: "assets/revillage.png",
    gradient: "linear-gradient(135deg, #2b2b2b 0%, #000000 100%)",
    desc: "Vivencie o survival horror como nunca antes no oitavo título principal da franquia Resident Evil. Ambientado alguns anos após os eventos terríveis do aclamado Resident Evil 7."
  },
  {
    id: 20,
    title: "It Takes Two",
    platform: "ps4/ps5/xbox",
    genre: "Co-op / Plataforma",
    developer: "Hazelight Studios",
    year: 2021,
    price: 69.90,
    ps4Price: 59.90,
    ps5Price: 69.90,
    xboxPrice: 69.90,
    rating: "4.9",
    image: "assets/ittakestwo.png",
    gradient: "linear-gradient(135deg, #ffb703 0%, #fb8500 100%)",
    desc: "Embarque na jornada mais louca da sua vida em It Takes Two, uma aventura de plataforma que quebra gêneros, criada puramente para o jogo cooperativo. Convide um amigo para jogar de graça."
  },
  {
    id: 21,
    title: "Assassin's Creed Valhalla",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Ação",
    developer: "Ubisoft Montreal",
    year: 2020,
    price: 89.90,
    ps4Price: 69.90,
    ps5Price: 89.90,
    xboxPrice: 79.90,
    rating: "4.7",
    image: "assets/acvalhalla.png",
    gradient: "linear-gradient(135deg, #005f73 0%, #0a9396 100%)",
    desc: "Torne-se Eivor, uma lenda viking em busca de glória. Explore um mundo aberto dinâmico e belíssimo na Inglaterra da Idade das Trevas. Ataque seus inimigos, expanda seu assentamento e consolide seu poder."
  },
  {
    id: 22,
    title: "The Witcher 3: Wild Hunt",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Ação",
    developer: "CD Projekt Red",
    year: 2015,
    price: 99.90,
    ps4Price: 79.90,
    ps5Price: 99.90,
    xboxPrice: 89.90,
    rating: "4.9",
    image: "assets/witcher3.png",
    gradient: "linear-gradient(135deg, #2b2b2b 0%, #d3a625 100%)",
    desc: "Torne-se Geralt de Rívia, um caçador de monstros mercenário, e explore o Continente devastado pela guerra e infestado de feras em sua busca pela Criança da Profecia."
  },
  {
    id: 23,
    title: "Resident Evil 2",
    platform: "ps4/ps5/xbox",
    genre: "Survival Horror",
    developer: "Capcom",
    year: 2019,
    price: 79.90,
    ps4Price: 59.90,
    ps5Price: 79.90,
    xboxPrice: 69.90,
    rating: "4.8",
    image: "assets/re2.png",
    gradient: "linear-gradient(135deg, #121c2b 0%, #000000 100%)",
    desc: "Um clássico do horror de sobrevivência totalmente refeito. Acompanhe o policial novato Leon S. Kennedy e a estudante universitária Claire Redfield enquanto tentam escapar de Raccoon City."
  },
  {
    id: 24,
    title: "Doom Eternal",
    platform: "ps4/ps5/xbox",
    genre: "FPS / Ação",
    developer: "id Software",
    year: 2020,
    price: 69.90,
    ps4Price: 49.90,
    ps5Price: 69.90,
    xboxPrice: 59.90,
    rating: "4.8",
    image: "assets/doometernal.png",
    gradient: "linear-gradient(135deg, #a80000 0%, #000000 100%)",
    desc: "Os exércitos do inferno invadiram a Terra. Torne-se o Slayer em uma campanha épica para um jogador para derrotar demônios entre dimensões e impedir a destruição final da humanidade."
  },
  {
    id: 25,
    title: "Assassin's Creed Mirage",
    platform: "ps4/ps5/xbox",
    genre: "Ação / Aventura",
    developer: "Ubisoft",
    year: 2023,
    price: 149.90,
    ps4Price: 119.90,
    ps5Price: 149.90,
    xboxPrice: 139.90,
    rating: "4.6",
    image: "assets/acmirage.png",
    gradient: "linear-gradient(135deg, #bfa15f 0%, #0a0f1d 100%)",
    desc: "Vivencie a história de Basim, um astuto ladrão de rua com visões pesadelo em busca de respostas e justiça, vagando pelas ruas movimentadas da Bagdá do século IX."
  },
  {
    id: 26,
    title: "LEGO Star Wars: The Skywalker Saga",
    platform: "ps4/ps5/xbox",
    genre: "Aventura / Lego",
    developer: "Traveller's Tales",
    year: 2022,
    price: 89.90,
    ps4Price: 69.90,
    ps5Price: 89.90,
    xboxPrice: 79.90,
    rating: "4.8",
    image: "assets/legostarwars.png",
    gradient: "linear-gradient(135deg, #ffe600 0%, #001f3f 100%)",
    desc: "Jogue todos os nove filmes da saga Star Wars em um jogo LEGO inovador e hilário. Explore a galáxia com total liberdade e dezenas de personagens icônicos."
  },
  {
    id: 27,
    title: "Street Fighter 6",
    platform: "ps4/ps5/xbox",
    genre: "Luta / Ação",
    developer: "Capcom",
    year: 2023,
    price: 179.90,
    ps4Price: 139.90,
    ps5Price: 179.90,
    xboxPrice: 169.90,
    rating: "4.7",
    image: "assets/sf6.png",
    gradient: "linear-gradient(135deg, #fc3c03 0%, #03fcf4 100%)",
    desc: "A evolução dos jogos de luta começa aqui. Alimentado pela RE Engine da Capcom, Street Fighter 6 apresenta três modos de jogo distintos: Fighting Ground, World Tour e Battle Hub."
  },
  {
    id: 28,
    title: "Fallout 4",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Mundo Aberto",
    developer: "Bethesda Game Studios",
    year: 2015,
    price: 59.90,
    ps4Price: 39.90,
    ps5Price: 59.90,
    xboxPrice: 49.90,
    rating: "4.6",
    image: "assets/fallout4.png",
    gradient: "linear-gradient(135deg, #0d3b66 0%, #f4d35e 100%)",
    desc: "Como o único sobrevivente do Refúgio 111, você entra em um mundo destruído pela guerra nuclear. Cada segundo é uma luta pela sobrevivência, e cada escolha é sua."
  },
  {
    id: 29,
    title: "The Elder Scrolls V: Skyrim Special Edition",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Fantasia",
    developer: "Bethesda Game Studios",
    year: 2016,
    price: 79.90,
    ps4Price: 49.90,
    ps5Price: 79.90,
    xboxPrice: 69.90,
    rating: "4.9",
    image: "assets/skyrim.png",
    gradient: "linear-gradient(135deg, #4a4a4a 0%, #1c1c1c 100%)",
    desc: "Vencedor de mais de 200 prêmios de Jogo do Ano, Skyrim Special Edition dá vida à fantasia épica com detalhes impressionantes. A Edição Especial inclui add-ons oficiais e mods."
  },
  {
    id: 30,
    title: "Monster Hunter Wilds",
    platform: "ps5/xbox",
    genre: "RPG / Caça",
    developer: "Capcom",
    year: 2025,
    price: 249.90,
    ps5Price: 249.90,
    xboxPrice: 249.90,
    rating: "4.8",
    image: "assets/mhwilds.png",
    gradient: "linear-gradient(135deg, #8c7355 0%, #1c140c 100%)",
    desc: "Forje novas alianças e cace monstros gigantescos em um ecossistema dinâmico e em constante mudança. A próxima evolução do aclamado RPG de ação da Capcom."
  },
  {
    id: 31,
    title: "Tekken 8",
    platform: "ps5/xbox",
    genre: "Luta / Ação",
    developer: "Bandai Namco",
    year: 2024,
    price: 199.90,
    ps5Price: 199.90,
    xboxPrice: 199.90,
    rating: "4.7",
    image: "assets/tekken8.png",
    gradient: "linear-gradient(135deg, #ff007f 0%, #000000 100%)",
    desc: "Prepare-se para o próximo capítulo da lendária franquia de luta. Visuais impressionantes, novos personagens e um sistema de combate agressivo redefinem o confronto mortal."
  },
  {
    id: 32,
    title: "Lies of P",
    platform: "ps4/ps5/xbox",
    genre: "RPG / Soulslike",
    developer: "Round8 Studio",
    year: 2023,
    price: 169.90,
    ps4Price: 129.90,
    ps5Price: 169.90,
    xboxPrice: 159.90,
    rating: "4.8",
    image: "assets/liesofp.png",
    gradient: "linear-gradient(135deg, #2b4c7e 0%, #0a0a0c 100%)",
    desc: "Você é um boneco criado por Gepeto que está preso em uma teia de mentiras, cercado por monstros inimagináveis e figuras pouco confiáveis na cidade decadente de Krat."
  },
  {
    id: 33,
    title: "Star Wars Jedi: Survivor",
    platform: "ps4/ps5/xbox",
    genre: "Ação / Aventura",
    developer: "Respawn Entertainment",
    year: 2023,
    price: 159.90,
    ps4Price: 119.90,
    ps5Price: 159.90,
    xboxPrice: 149.90,
    rating: "4.7",
    image: "assets/jedisurvivor.png",
    gradient: "linear-gradient(135deg, #ff7b00 0%, #003366 100%)",
    desc: "A história de Cal Kestis continua neste jogo de ação e aventura em terceira pessoa da Respawn Entertainment, agora expandida para consoles da antiga e nova geração."
  },
  {
    id: 34,
    title: "EA Sports FC 25",
    platform: "ps4/ps5/xbox",
    genre: "Esportes / Futebol",
    developer: "EA Sports",
    year: 2024,
    price: 120.00,
    ps4Price: 100.00,
    ps5Price: 100.00,
    xboxPrice: 120.00,
    rating: "4.6",
    image: "assets/fc25.png",
    gradient: "linear-gradient(135deg, #001035 0%, #d81e5b 100%)",
    desc: "Entre em campo com o EA SPORTS FC 25 e gerencie seu time rumo à glória. Com o novo sistema FC IQ, experimente táticas ultra-realistas inspiradas no futebol moderno."
  },
  {
    id: 35,
    title: "Baldur's Gate 3",
    platform: "ps5/xbox",
    genre: "RPG / Fantasia",
    developer: "Larian Studios",
    year: 2023,
    price: 199.90,
    ps5Price: 199.90,
    xboxPrice: 199.90,
    rating: "5.0",
    image: "assets/baldursgate3.png",
    gradient: "linear-gradient(135deg, #a30000 0%, #200000 100%)",
    desc: "Reúna seu grupo e volte aos Reinos Esquecidos em uma história de companheirismo e traição, sacrifício e sobrevivência, e a atração do poder absoluto."
  }
];

// Estado da Aplicação
const appState = {
  currentPlatform: "all",
  searchQuery: "",
  selectedGame: null
};

// --- SEGURANÇA: Sanitização de String contra XSS ---
function sanitizeInput(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>"']/g, function(match) {
    const escapeMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;'
    };
    return escapeMap[match];
  });
}

// --- RENDERIZAR CATÁLOGO ---
function renderCatalog() {
  const gameGrid = document.getElementById("game-grid");
  gameGrid.innerHTML = "";

  // Filtra os jogos com base na plataforma e busca
  const filteredGames = GAMES_DATABASE.filter(game => {
    const platformMatch = appState.currentPlatform === "all" || 
                          game.platform === appState.currentPlatform ||
                          game.platform.split('/').includes(appState.currentPlatform);
    const cleanQuery = sanitizeInput(appState.searchQuery).toLowerCase();
    const titleMatch = game.title.toLowerCase().includes(cleanQuery) || 
                       game.genre.toLowerCase().includes(cleanQuery);
    
    return platformMatch && titleMatch;
  });

  if (filteredGames.length === 0) {
    gameGrid.innerHTML = `
      <div class="empty-catalog">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="m15 9-6 6M9 9l6 6"/>
        </svg>
        <h3>Nenhum jogo encontrado</h3>
        <p>Tente ajustar a sua busca ou trocar de plataforma.</p>
      </div>
    `;
    return;
  }

  filteredGames.forEach(game => {
    // Agora o card é uma tag 'a' que abre em nova aba
    const card = document.createElement("a");
    card.className = "game-card";
    card.href = `checkout.html?id=${game.id}`;
    card.target = "_blank";
    card.style.textDecoration = "none";
    
    // Obter classe específica de plataforma para borda e rótulo dinâmico
    let badgeClass = "";
    let platformLabel = "";
    const platforms = game.platform.split('/');
    if (platforms.length > 1) {
      badgeClass = 'badge-multi';
      platformLabel = platforms.map(p => {
        if (p === 'xbox') return 'Xbox';
        return p.toUpperCase();
      }).join(' / ');
    } else {
      badgeClass = `badge-${game.platform}`;
      if (game.platform === 'xbox') {
        platformLabel = 'Xbox Series X|S';
      } else {
        platformLabel = game.platform.toUpperCase();
      }
    }

    let priceText = "";
    if (platforms.length > 1) {
      let minPrice = game.price;
      if (game.ps4Price !== undefined && game.ps4Price < minPrice) minPrice = game.ps4Price;
      if (game.ps5Price !== undefined && game.ps5Price < minPrice) minPrice = game.ps5Price;
      if (game.xboxPrice !== undefined && game.xboxPrice < minPrice) minPrice = game.xboxPrice;
      priceText = `A partir de R$ ${minPrice.toFixed(2).replace('.', ',')}`;
    } else {
      priceText = `R$ ${game.price.toFixed(2).replace('.', ',')}`;
    }

    card.innerHTML = `
      <div class="card-img-wrapper">
        <img class="card-img" src="${game.image}" alt="${sanitizeInput(game.title)}">
        <span class="card-platform-badge ${badgeClass}">${platformLabel}</span>
      </div>
      <div class="card-content">
        <span class="card-genre">${sanitizeInput(game.genre)}</span>
        <h3 class="card-title">${sanitizeInput(game.title)}</h3>
        <div class="card-footer">
          <div class="card-price-container">
            <span class="card-price-label">Preço</span>
            <span class="card-price">${priceText}</span>
          </div>
          <button class="card-btn" title="Comprar Jogo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    gameGrid.appendChild(card);
  });
}

// --- ADICIONA EVENT LISTENERS ---
function setupEvents() {
  // Controle de Abas de Filtro
  const filterTabs = document.getElementById("filter-tabs");
  filterTabs.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-btn")) {
      filterTabs.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
      e.target.classList.add("active");
      
      appState.currentPlatform = e.target.getAttribute("data-platform");
      renderCatalog();
    }
  });

  // Busca Inteligente
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    appState.searchQuery = e.target.value;
    renderCatalog();
  });

  // Central de Ajuda
  const openHelpModal = () => {
    document.getElementById("help-modal").classList.add("active");
  };

  document.getElementById("help-btn").addEventListener("click", openHelpModal);
  
  const heroHelpBtn = document.getElementById("hero-help-btn");
  if (heroHelpBtn) {
    heroHelpBtn.addEventListener("click", openHelpModal);
  }

  const footerHelpLink = document.getElementById("footer-help-link");
  if (footerHelpLink) {
    footerHelpLink.addEventListener("click", (e) => {
      e.preventDefault();
      openHelpModal();
    });
  }

  const footerHelpTriggers = document.querySelectorAll(".footer-help-trigger");
  footerHelpTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openHelpModal();
    });
  });

  document.getElementById("close-help-btn").addEventListener("click", () => {
    document.getElementById("help-modal").classList.remove("active");
  });
}

// --- SISTEMA DE NOTIFICAÇÃO TOAST ---
function showToast(message, type = "info") {
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.position = "fixed";
    toastContainer.style.bottom = "30px";
    toastContainer.style.right = "30px";
    toastContainer.style.zIndex = "11000";
    toastContainer.style.display = "flex";
    toastContainer.style.flexDirection = "column";
    toastContainer.style.gap = "10px";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  toast.style.background = "var(--color-bg-surface-elevated)";
  toast.style.color = "var(--color-text-high)";
  toast.style.padding = "16px 24px";
  toast.style.borderRadius = "12px";
  toast.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.5)";
  toast.style.border = "1px solid var(--color-border)";
  
  if (type === "success") toast.style.borderLeft = "4px solid var(--color-success)";
  else if (type === "error") toast.style.borderLeft = "4px solid var(--color-error)";
  else if (type === "warning") toast.style.borderLeft = "4px solid var(--color-primary)";
  else toast.style.borderLeft = "4px solid var(--color-text-medium)";

  toast.style.fontSize = "0.9rem";
  toast.style.fontWeight = "600";
  toast.style.display = "flex";
  toast.style.alignItems = "center";
  toast.style.gap = "12px";
  toast.style.transform = "translateY(20px)";
  toast.style.opacity = "0";
  toast.style.transition = "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease";

  const safeMessage = sanitizeInput(message);
  toast.innerHTML = `<span>${safeMessage}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";
  }, 10);

  setTimeout(() => {
    toast.style.transform = "translateY(20px)";
    toast.style.opacity = "0";
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}

// --- EVENTO DE CARREGAMENTO INICIAL ---
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  setupEvents();

  setTimeout(() => {
    const loadingScreen = document.getElementById("loading-screen");
    if (loadingScreen) loadingScreen.classList.add("fade-out");
  }, 1500);
});
