const DATA = {
  lavacao_individual: {
    label: "Lavação Individual",
    title: "LAVAÇÃO INDIVIDUAL",
    desc: "Lavagem com snow foam, limpeza de detalhes com pincel, rodas e pneus, aspiração interna completa, limpeza de painéis e portas, forro de portas, revitalização dos plásticos, vidros internos e externos, acabamento com pretinho nos pneus, aroma e tapetes personalizados NB.",
    pacotes: [
      { nome: "P", tag: "Pequeno", preco: "70", itens: ["Corsa • HB20 • Argo", "Onix • Pollo • Golf", "e similares"], destaque: false },
      { nome: "M", tag: "Médio", preco: "90", itens: ["Corolla • Cobalt • Virtus", "Cruze • Civic • Yaris", "e similares"], destaque: false },
      { nome: "G", tag: "Grande", preco: "120", itens: ["Compass • Fiat Toro • Nivus", "ASX • TR4 • HRV", "e similares"], destaque: true },
      { nome: "GG", tag: "Extra Grande", preco: "150", itens: ["Commander • Outlander", "Santa Fé • Pagero • Hilux • SW4", "e similares"], destaque: false },
    ]
  },
  lavacao_premium: {
    label: "Lavação Detalhada Premium",
    title: "LAVAÇÃO DETALHADA PREMIUM",
    desc: "Pré-lavagem com snow foam, lavagem externa com snow foam, descontaminação leve da pintura, desmontagem das placas, cera protetora na pintura, limpeza com pincel, borrachas, desmontagem e higienização dos bancos, couro (se aplicável), carpetes e tapetes, teto e quebra-sol, colunas e console, cintos de segurança, porta-malas e acabamento premium interno e externo.",
    pacotes: [
      { nome: "P", tag: "Pequeno", preco: "520", itens: ["Corsa • HB20 • Argo", "Onix • Pollo • Golf", "e similares"], destaque: false },
      { nome: "M", tag: "Médio", preco: "560", itens: ["Corolla • Cobalt • Virtus", "Cruze • Civic • Yaris", "e similares"], destaque: false },
      { nome: "G", tag: "Grande", preco: "620", itens: ["Compass • Fiat Toro • Nivus", "ASX • TR4 • HRV", "e similares"], destaque: true },
      { nome: "GG", tag: "Extra Grande", preco: "830", itens: ["Commander • Outlander", "Santa Fé • Pagero • Hilux • SW4", "e similares"], destaque: false },
    ]
  },
  chuva_acida: {
    label: "Remoção de Chuva Ácida",
    title: "REMOÇÃO DE CHUVA ÁCIDA",
    desc: "Indicado para eliminar manchas de chuva ácida e minerais, restaurando a transparência e a visibilidade dos vidros. Processo: lavagem dos vidros, descontaminação química para remoção de minerais, aplicação de proteção hidrorrepelente e neutralização e limpeza final. Resultado: vidros limpos, uniformes e renovados.",
    pacotes: [
      { nome: "Para-brisa", tag: "Parcial", preco: "200", itens: ["Lavagem do vidro", "Descontaminação química", "Remoção de minerais", "Proteção hidrorrepelente", "Neutralização e limpeza final"], destaque: false },
      { nome: "Completo", tag: "Recomendado", preco: "350", itens: ["Todos os vidros", "Descontaminação química", "Remoção de minerais", "Proteção hidrorrepelente", "Neutralização e limpeza final"], destaque: true },
    ]
  },
  cliente_fiel: {
    label: "Pacote Cliente Fiel",
    title: "PACOTE CLIENTE FIEL",
    desc: "Pacotes mensais com horário sempre garantido. 4 lavagens por mês (1 por semana) com opção de cera inclusa. Economize mantendo seu carro sempre limpo e com horário reservado só para você. *Preços indicados para tamanho P — consulte para M, G e GG.",
    pacotes: [
      { nome: "Pacote 1", tag: "4 Lavagens/mês", preco: "260", itens: ["4 lavagens (1 por semana)", "Horário sempre garantido", "M: R$340 • G: R$410 • GG: R$530"], destaque: false },
      { nome: "Pacote 2", tag: "4 Lavagens + 1 Cera", preco: "290", itens: ["4 lavagens (1 por semana)", "1 cera por mês inclusa", "Horário sempre garantido", "M: R$390 • G: R$450 • GG: R$580"], destaque: true },
      { nome: "Pacote 3", tag: "4 Lavagens + 2 Ceras", preco: "330", itens: ["4 lavagens (1 por semana)", "2 ceras quinzenais inclusas", "Horário sempre garantido", "M: R$430 • G: R$490 • GG: R$630"], destaque: false },
    ]
  },
  couro: {
    label: "Higienização + Hidratação de Couro",
    title: "HIGIENIZAÇÃO + HIDRATAÇÃO EM BANCOS DE COURO",
    desc: "Indicado para recuperar a aparência, uniformizar a cor, reduzir marcas leves e devolver o brilho. Processo: preparação das superfícies, limpeza inicial, avaliação do estado do couro, aplicação de produto revitalizador, esfregação leve para penetração, remoção do excesso com pano limpo e verificação da uniformidade e maciez. Resultado: visual renovado e sensação de couro novo.",
    pacotes: [
      { nome: "Banco Preto", tag: "Todos os bancos", preco: "250", itens: ["Preparação das superfícies", "Limpeza inicial", "Produto revitalizador", "Verificação de maciez", "Visual renovado"], destaque: false },
      { nome: "Banco Caramelo", tag: "Todos os bancos", preco: "280", itens: ["Preparação das superfícies", "Limpeza inicial", "Produto revitalizador", "Verificação de maciez", "Valor pode variar conforme estado"], destaque: true },
    ]
  },
  limpeza_teto: {
    label: "Limpeza de Teto",
    title: "LIMPEZA DE TETO",
    desc: "Indicado para eliminar manchas e sujeiras do teto, devolvendo o aspecto limpo e renovado ao interior do veículo. Processo: aplicação de produto específico para tecido, escovação suave e controlada, remoção da sujeira com microfibra e secagem assistida. Resultado: teto limpo e renovado, remoção de manchas (conforme estado do tecido), aparência uniforme e mais clara.",
    pacotes: [
      { nome: "Limpeza de Teto", tag: "Preço sob avaliação", preco: "180", itens: ["Produto específico para tecido", "Escovação suave e controlada", "Remoção com microfibra", "Secagem assistida", "Valor de R$180 a R$250 conforme carro e estado do tecido"], destaque: true }
    ]
  },
  polimentos: {
    label: "Polimentos",
    title: "POLIMENTOS",
    desc: "Devolvemos o brilho e a profundidade da sua pintura com técnicas profissionais. Escolha o pacote ideal conforme o estado e o resultado esperado para o seu veículo.",
    pacotes: [
      {
        nome: "Polimento Comercial",
        tag: "Essencial",
        preco: "A combinar",
        itens: [
          "Lavagem completa",
          "Descontaminação de pintura",
          "Polimento de pintura",
          "Aplicação de proteção de 3 meses"
        ],
        destaque: false
      },
      {
        nome: "Polimento Técnico",
        tag: "Recomendado",
        preco: "A combinar",
        itens: [
          "Lavagem completa",
          "Descontaminação de pintura",
          "Polimento de pintura minimalista",
          "Aplicação de coating em pasta"
        ],
        destaque: true
      }
    ]
  },
  vitrificacao_plasticos_vidros: {
    label: "Vitrificação de Plásticos e Vidros",
    title: "VITRIFICAÇÃO DE PLÁSTICOS E VIDROS",
    desc: "Indicado para proteger e restaurar plásticos desgastados, além de criar uma camada hidrofóbica nos vidros. Processo: descontaminação profunda das superfícies, preparação química, e aplicação de vitrificador específico para plásticos e para os vidros. Resultado: plásticos com cor revitalizada, com proteção contra raios UV e ressecamento. Vidros com alta repelência à água, garantindo maior visibilidade em dias de chuva.",
    pacotes: [
      {
        nome: "Vitrificação Completa",
        tag: "Plásticos e Vidros",
        preco: "A combinar",
        itens: [
          "Descontaminação profunda de vidros e plásticos",
          "Revitalização e proteção UV prolongada (plásticos)",
          "Camada hidrofóbica e repelente de chuva (vidros)",
          "Maior segurança e visibilidade no trânsito",
          "Valor a combinar mediante avaliação do veículo"
        ],
        destaque: false
      },
      {
        nome: "Vitrificação de Pintura",
        tag: "Recomendado",
        preco: "A combinar",
        itens: [
          "Lavagem completa",
          "Aplicação de verniz nas rodas",
          "Descontaminação de pintura",
          "Polimento comercial",
          "Aplicação de coating cerâmico"
        ],
        destaque: true
      }
    ]
  }
};

// Rola suavemente para uma seção dentro da página home
function scrollToSection(id) {
  // Se não estiver na home, volta primeiro
  if (!document.getElementById('page-home').classList.contains('active')) {
    showPage('home');
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) document.getElementById('page-home').scrollTop = el.offsetTop - 80;
    }, 50);
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    document.getElementById('page-home').scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  }
}

// Troca de página — cada .page tem seu próprio scroll interno
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
    page.scrollTop = 0; // zera o scroll de cada página
  });

  if (pageId === 'home') {
    document.getElementById('page-home').classList.add('active');
  } else if (pageId === 'servico') {
    document.getElementById('page-servico').classList.add('active');
  }
}

// Renderiza a página de detalhes do serviço
function showServico(servicoId) {
  const data = DATA[servicoId];
  if (!data) return;

  document.getElementById('servico-label').innerText = data.label;
  document.getElementById('servico-title').innerText = data.title;
  document.getElementById('servico-desc').innerText = data.desc;

  const grid = document.getElementById('pacotes-grid');
  grid.innerHTML = '';

  data.pacotes.forEach(pacote => {
    const itensHTML = pacote.itens.map(item => `
      <li>
        <svg class="check" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 8l3 3 7-7"/>
        </svg>
        ${item}
      </li>
    `).join('');

    const card = document.createElement('div');
    card.className = `pacote-card ${pacote.destaque ? 'destaque' : ''}`;
    card.innerHTML = `
      <div class="pacote-tag ${pacote.destaque ? 'best' : ''}">${pacote.tag}</div>
      <h3 class="pacote-nome">${pacote.nome}</h3>
      <div class="pacote-preco">
        <span class="preco-cifrao">${pacote.preco === 'A combinar' ? '' : 'R$'}</span>
        <span class="preco-valor">${pacote.preco}</span>
      </div>
      <ul class="pacote-itens">${itensHTML}</ul>
      <button class="btn-pacote" onclick="alert('Pacote ${pacote.nome} selecionado! Entre em contato para agendar.')">Selecionar</button>
    `;
    grid.appendChild(card);
  });

  showPage('servico');
}
