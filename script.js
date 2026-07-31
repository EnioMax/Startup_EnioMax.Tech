/* ==========================================================================
   EnioMaxHub — main.js (vanilla, sem dependências)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------- Menu mobile (hambúrguer) ------------------------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    });

    // Fecha o menu ao clicar em qualquer link (essencial em mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------- Header ao rolar a página --------------------------- */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------- Scrollspy: link ativo na navegação ------------------------- */
  var spySections = Array.prototype.slice.call(document.querySelectorAll('section[id], footer[id]'));
  var navLinksAll = document.querySelectorAll('.nav-link');
  var linkBySection = {};

  navLinksAll.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href && href.charAt(0) === '#') {
      linkBySection[href.slice(1)] = link;
    } else if (href && href.indexOf('index.html') !== -1) {
      linkBySection.hero = link; // "Início" aponta para a Home
    }
  });

  function updateActiveLink() {
    if (!spySections.length) return;
    var pos = window.scrollY + 140;
    var current = 'hero';
    spySections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = 'contato';
    }
    navLinksAll.forEach(function (l) { l.classList.remove('is-active'); });
    var active = linkBySection[current];
    if (active) active.classList.add('is-active');
  }

  updateActiveLink();
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  window.addEventListener('resize', updateActiveLink, { passive: true });

  /* --------------------------------- Ícones Lucide --------------------------------- */
  if (window.lucide) {
    lucide.createIcons();
  }

  /* ------------------------- Painel do Hero: entrada + contagem ------------------------- */
  var dashboard = document.querySelector('.dashboard');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateDashboardNumbers(root) {
    var statusEls = root.querySelectorAll('.status.success');
    statusEls.forEach(function (el) {
      var text = el.textContent.trim();
      var match = text.match(/^([+-]?)(\d+)(.*)$/);
      if (!match) return; // valores não-numéricos ("Ativo", "IA") ficam como estão

      var prefix = match[1];
      var target = parseInt(match[2], 10);
      var suffix = match[3];

      if (prefersReduced) {
        el.textContent = prefix + target + suffix;
        return;
      }

      var duration = 900;
      var start = null;

      function step(timestamp) {
        if (start === null) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var current = Math.floor(progress * target);
        el.textContent = prefix + current + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = prefix + target + suffix;
        }
      }
      requestAnimationFrame(step);
    });
  }

  if (dashboard && 'IntersectionObserver' in window) {
    var dashboardObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-active');
          animateDashboardNumbers(entry.target);
          dashboardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    dashboardObserver.observe(dashboard);
  } else if (dashboard) {
    // Fallback sem IntersectionObserver: mostra tudo direto
    dashboard.classList.add('is-active');
    animateDashboardNumbers(dashboard);
  }

  /* ------------------------- Cards de Serviços: entrada em cascata ------------------------- */
  var servicesGrid = document.querySelector('.services-grid');
  if (servicesGrid) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      servicesGrid.classList.add('is-visible');
    } else {
      var gridObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            servicesGrid.classList.add('is-visible');
            gridObserver.unobserve(servicesGrid);
          }
        });
      }, { threshold: 0.12 });
      gridObserver.observe(servicesGrid);
    }
  }

  /* ------------------------- Depoimentos: entrada em cascata ------------------------- */
  var testimonialsGrid = document.querySelector('.testimonials-grid');
  if (testimonialsGrid) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      testimonialsGrid.classList.add('is-visible');
    } else {
      var tstObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            testimonialsGrid.classList.add('is-visible');
            tstObserver.unobserve(testimonialsGrid);
          }
        });
      }, { threshold: 0.12 });
      tstObserver.observe(testimonialsGrid);
    }
  }

  /* ------------------------- Sobre: entrada em cascata ------------------------- */
  var sobreGrid = document.querySelector('.sobre-grid-modern');
  if (sobreGrid) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      sobreGrid.classList.add('is-visible');
    } else {
      var sobreObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            sobreGrid.classList.add('is-visible');
            sobreObserver.unobserve(sobreGrid);
          }
        });
      }, { threshold: 0.1 });
      sobreObserver.observe(sobreGrid);
    }
  }

  /* ------------------------- Contato: entrada em cascata ------------------------- */
  var contactContent = document.querySelector('.contact-content');
  if (contactContent) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      contactContent.classList.add('is-visible');
    } else {
      var contactObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            contactContent.classList.add('is-visible');
            contactObserver.unobserve(contactContent);
          }
        });
      }, { threshold: 0.15 });
      contactObserver.observe(contactContent);
    }
  }
})();

/* ------------------------------- Smart Preview ------------------------------- */
/* Globais porque o HTML as chama via onclick/onsubmit. */

/**
 * Efeito de "digitação" — escreve `text` dentro de `el`, caractere por
 * caractere, e resolve a Promise quando termina. Usado para dar a sensação
 * de que a proposta está sendo gerada em tempo real, não só trocada.
 */
function typeText(el, text, speed) {
  el.textContent = '';
  var i = 0;
  return new Promise(function (resolve) {
    (function type() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        resolve();
      }
    })();
  });
}

/**
 * Corta um texto em `max` caracteres, sem quebrar palavra no meio,
 * e adiciona reticências. Usado no selo de personalização.
 */
function truncateText(str, max) {
  if (str.length <= max) return str;
  var cut = str.slice(0, max);
  var lastSpace = cut.lastIndexOf(' ');
  if (lastSpace > 0) cut = cut.slice(0, lastSpace);
  return cut.trim() + '…';
}

/**
 * Cria (se ainda não existir) o selo "Gerado agora para: ..." logo
 * abaixo da tag "ESTRUTURA SUGERIDA", usando o texto real que a pessoa
 * digitou — reforça que a proposta foi montada na hora, para aquele
 * negócio específico, não é um resultado genérico de categoria.
 */
function ensurePersonalizationBadge(rawNeeds) {
  var previewCard = document.querySelector('#result .preview-card');
  if (!previewCard) return;

  var badge = document.getElementById('personalization-badge');
  if (!badge) {
    badge = document.createElement('div');
    badge.id = 'personalization-badge';
    badge.className = 'personalization-badge';
    var tag = previewCard.querySelector('.preview-tag');
    if (tag) {
      tag.insertAdjacentElement('afterend', badge);
    } else {
      previewCard.insertBefore(badge, previewCard.firstChild);
    }
  }
  badge.textContent = 'Gerado agora para: "' + truncateText(rawNeeds, 70) + '"';
}

/**
 * Adiciona um rótulo "O que já está incluso" acima do checklist de
 * features, e agrupa visualmente o bloco (o estilo do agrupamento vem
 * do CSS em .preview-features).
 */
function ensureFeaturesLabel() {
  var featuresBox = document.querySelector('#result .preview-features');
  if (!featuresBox) return;
  if (document.getElementById('features-label')) return;

  var label = document.createElement('p');
  label.id = 'features-label';
  label.className = 'preview-features__label';
  label.textContent = 'O que já está incluso nessa estrutura:';
  featuresBox.insertAdjacentElement('beforebegin', label);
}

/**
 * Cria a seta pulsante que conecta visualmente o resultado ao
 * formulário de captação logo abaixo — evita que a pessoa pare de
 * prestar atenção assim que vê o mockup e não desça até o CTA real.
 */
function ensureScrollHint() {
  var leadHeader = document.querySelector('#result form.lead-form');
  if (!leadHeader) return;
  if (document.getElementById('scroll-hint-arrow')) return;

  var hint = document.createElement('div');
  hint.id = 'scroll-hint-arrow';
  hint.className = 'scroll-hint-arrow';
  hint.setAttribute('aria-hidden', 'true');
  hint.textContent = '↓';

  // Insere antes do bloco "Gostou da proposta?" (o section-header que
  // vem logo antes do formulário dentro de #result).
  var headerBlock = leadHeader.previousElementSibling;
  if (headerBlock) {
    headerBlock.parentNode.insertBefore(hint, headerBlock);
  }
}

/**
 * Acrescenta uma explicação em linguagem simples ao lado de cada item
 * do checklist (ex: o que é "SEO" na prática) — clientes leigos não
 * conhecem os termos técnicos, então a explicação evita que o item
 * pareça só "jargão" sem significado pra eles.
 */
function ensureFeatureExplanations() {
  var explanations = {
    'feat-1': 'pensada para transformar visitante em cliente',
    'feat-2': 'faz sua empresa aparecer no Google quando alguém pesquisar por você',
    'feat-3': 'o cliente fala com você direto pelo WhatsApp',
    'feat-4': 'funciona bem no celular, tablet e computador'
  };

  Object.keys(explanations).forEach(function (id) {
    var label = document.getElementById(id);
    if (!label) return;
    var item = label.closest('.feature-item');
    if (!item || item.querySelector('.feature-item__hint')) return;

    var hint = document.createElement('small');
    hint.className = 'feature-item__hint';
    hint.textContent = explanations[id];
    item.appendChild(hint);
  });
}

/**
 * Cria (se ainda não existir) o bloco "e não para por aí", mostrando
 * que a solução também conecta com redes sociais e Google — sem isso,
 * o resultado parece só "um site", mas o serviço vai além disso.
 */
function ensureExpansionTeaser() {
  var featuresBox = document.querySelector('#result .preview-features');
  if (!featuresBox) return;
  if (document.getElementById('expansion-teaser')) return;

  var teaser = document.createElement('div');
  teaser.id = 'expansion-teaser';
  teaser.className = 'expansion-teaser';
  teaser.innerHTML =
    '<p class="expansion-teaser__title">E não para só no site:</p>' +
    '<div class="expansion-teaser__items">' +
      '<span class="expansion-teaser__item"><i data-lucide="instagram"></i> Redes Sociais</span>' +
      '<span class="expansion-teaser__item"><i data-lucide="search"></i> Aparecer no Google</span>' +
      '<span class="expansion-teaser__item"><i data-lucide="trending-up"></i> Divulgação e Crescimento</span>' +
    '</div>';

  featuresBox.insertAdjacentElement('afterend', teaser);
  if (window.lucide) {
    lucide.createIcons();
  }
}

function simulateSite() {
  var needsField = document.getElementById('user-needs');
  var needs = needsField ? needsField.value.trim() : '';

  if (!needs) {
    alert('Por favor, descreva o seu negócio para simularmos.');
    return;
  }

  document.getElementById('simulador-form-step').style.display = 'none';
  document.getElementById('loading').style.display = 'block';

  // Mensagens rotativas durante o loading — reforçam a sensação de
  // processamento real, em vez de uma barra de espera genérica.
  var loadingMsgs = [
    'Lendo o seu negócio...',
    'Montando a estrutura ideal...',
    'Aplicando identidade visual...',
    'Finalizando sua proposta...'
  ];
  var msgEl = document.querySelector('#loading .text-muted');
  var msgIndex = 0;
  if (msgEl) msgEl.textContent = loadingMsgs[0];
  var msgInterval = setInterval(function () {
    msgIndex = (msgIndex + 1) % loadingMsgs.length;
    if (msgEl) msgEl.textContent = loadingMsgs[msgIndex];
  }, 650);

  setTimeout(async function () {
    clearInterval(msgInterval);
    document.getElementById('loading').style.display = 'none';
    document.getElementById('result').style.display = 'block';

    var title = document.getElementById('res-title');
    var desc = document.getElementById('res-desc');
    var badge = document.getElementById('mock-badge');
    var icon = document.getElementById('mock-icon');
    var cta = document.getElementById('mock-cta');
    var lower = needs.toLowerCase();

    // Catálogo de segmentos conhecidos. Cada categoria tem palavras-chave
    // que podem aparecer na descrição; a que acumular mais correspondências
    // vence. Frases compostas (com espaço) contam em dobro por serem mais
    // específicas — e em empate ganha a que vier primeiro nesta lista.
    var categories = [
      {
        keywords: ['advogad', 'direito', 'jurídic', 'juridic', 'oab'],
        data: {
          title: 'Portal de Autoridade Jurídica',
          desc: 'Uma estrutura focada em transmitir confiança, com áreas para especialidades, blog jurídico e agendamento de consultas via WhatsApp.',
          badge: 'Jurídico',
          icon: 'scale',
          cta: 'Fale com um Advogado',
          name: 'Escritório de Advocacia',
          category: 'Advocacia',
          score: 85,
          scoreNote: 'Alto potencial: clientes buscam autoridade e confiança no Google.'
        }
      },
      {
        keywords: ['clínica', 'clinica', 'médic', 'medic', 'saúde', 'saude', 'consultório', 'consultorio', 'dentist', 'odontolog', 'psicólog', 'psicolog', 'fisioterap', 'nutricionist', 'farmácia', 'farmacia', 'drogari', 'terapeuta', 'fonoaudiólog', 'fonoaudiolog', 'enfermeir', 'pediatr'],
        data: {
          title: 'Portal de Autoridade em Saúde',
          desc: 'Estrutura voltada à confiança, com apresentação de especialidades, agendamento online e conteúdo educativo para pacientes.',
          badge: 'Saúde',
          icon: 'stethoscope',
          cta: 'Agendar Consulta',
          name: 'Sua Clínica',
          category: 'Saúde',
          score: 89,
          scoreNote: 'Ótimo potencial: agendamento online e conteúdo educativo geram confiança.'
        }
      },
      {
        keywords: ['oficina', 'mecânic', 'mecanic', 'automotiv', 'carro', 'moto', 'pneu', 'autopeças', 'autopecas', 'lavagem', 'veículo', 'veiculo', 'concessionária', 'concessionaria', 'guincho', 'reboque', 'funilari'],
        data: {
          title: 'Portal Automotivo de Confiança',
          desc: 'Estrutura para apresentar serviços, orçamento online e depoimentos de clientes — com botão direto para o WhatsApp.',
          badge: 'Automotivo',
          icon: 'car',
          cta: 'Orçar pelo WhatsApp',
          name: 'Oficina / Centro Automotivo',
          category: 'Automotivo',
          score: 85,
          scoreNote: 'Bom potencial: orçamento online e prova de serviços atraem mais clientes.'
        }
      },
      {
        keywords: ['beleza', 'cosmétic', 'cosmetic', 'estétic', 'estetic', 'salão', 'salao', 'maquiag', 'barbearia', 'manicure', 'pedicure', 'cabeleireir', 'sobrancelha', 'unha', 'depilac', 'cabelo', 'esmalte', 'esmalteri', 'micropigmentaç', 'micropigmentac', 'lashes', 'esteticista', 'barba', 'tatuag', 'tatuad'],
        data: {
          title: 'Vitrine de Beleza & Estética',
          desc: 'Catálogo de produtos ou serviços, agendamento online e destaque para promoções e pacotes especiais.',
          badge: 'Beleza & Estética',
          icon: 'sparkles',
          cta: 'Agendar Horário',
          name: 'Salão de Beleza',
          category: 'Beleza & Estética',
          score: 88,
          scoreNote: 'Ótimo potencial: agendamento online e vitrine de resultados atraem clientes novos.'
        }
      },
      {
        keywords: ['pet', 'petshop', 'cachorro', 'gato', 'animal', 'banho e tosa', 'tosa', 'veterinár', 'veterinari', 'ração', 'racao', 'canil'],
        data: {
          title: 'Portal Pet com Agenda Online',
          desc: 'Vitrine para serviços como banho e tosa, produtos e agendamento online — com dicas para tutores e depoimentos de clientes.',
          badge: 'Pet Care',
          icon: 'paw-print',
          cta: 'Agendar Banho e Tosa',
          name: 'Pet Shop / Pet Care',
          category: 'Pet Care',
          score: 86,
          scoreNote: 'Ótimo potencial: tutores buscam serviços próximos e agendamento fácil.'
        }
      },
      {
        keywords: ['imobiliári', 'imobiliari', 'imóveis', 'imoveis', 'imóvel', 'imovel', 'corretor', 'apartamento', 'terreno', 'aluguel', 'alugo', 'locação', 'locacao', 'loteamento'],
        data: {
          title: 'Portfólio Imobiliário Premium',
          desc: 'Apresentação de imóveis com fotos, filtros por região e captação de leads para corretores via WhatsApp.',
          badge: 'Imobiliário',
          icon: 'building-2',
          cta: 'Falar com Corretor',
          name: 'Sua Imobiliária',
          category: 'Imobiliário',
          score: 90,
          scoreNote: 'Potencial altíssimo: portfólio de imóveis e captação de leads são decisivos.'
        }
      },
      {
        keywords: ['moda', 'roupa', 'vestuário', 'vestuario', 'boutique', 'confecç', 'brechó', 'brecho', 'calçado', 'calcado', 'sapato', 'acessóri', 'acessori'],
        data: {
          title: 'Vitrine Digital de Moda',
          desc: 'Catálogo visual dos looks, coleções em destaque e compra facilitada direto pelo WhatsApp ou checkout online.',
          badge: 'Moda & Vestuário',
          icon: 'shirt',
          cta: 'Ver Coleção',
          name: 'Loja de Moda',
          category: 'Moda & Vestuário',
          score: 90,
          scoreNote: 'Potencial altíssimo: moda é um dos segmentos que mais converte pelas redes.'
        }
      },
      {
        keywords: ['construção', 'construcao', 'reforma', 'obra', 'engenheir', 'arquitet', 'pedreir', 'eletricist', 'encanador', 'pintor', 'serralheri', 'marcenari', 'gesseir', 'telhador', 'impermeabiliza', 'manutenç', 'manutenc', 'conserto', 'reparo', 'residencial', 'dedetiza'],
        data: {
          title: 'Portfólio de Construção & Reformas',
          desc: 'Estrutura para apresentar obras e serviços, com galeria de antes e depois, orçamento online e depoimentos que geram confiança.',
          badge: 'Construção & Reformas',
          icon: 'hammer',
          cta: 'Pedir Orçamento',
          name: 'Sua Construtora',
          category: 'Construção & Reformas',
          score: 86,
          scoreNote: 'Ótimo potencial: portfólio e orçamento online atraem clientes da região.'
        }
      },
      {
        keywords: ['casa', 'casa e ', 'cama', 'mesa e banho', 'enxoval', 'decora', 'utilidades domésticas', 'móveis', 'moveis', 'colchão', 'colchao'],
        data: {
          title: 'Catálogo para o Lar',
          desc: 'Vitrine de produtos para casa, com categorias organizadas, promoções em destaque e pedido direto pelo WhatsApp.',
          badge: 'Casa & Decoração',
          icon: 'sofa',
          cta: 'Ver Catálogo',
          name: 'Loja para o Lar',
          category: 'Casa & Decoração',
          score: 87,
          scoreNote: 'Bom potencial: catálogo organizado e WhatsApp aumentam as vendas diretas.'
        }
      },
      {
        keywords: ['restaurante', 'comida', 'delivery', 'espetinho', 'lanche', 'marmita', 'marmitex', 'cardápio', 'cardapio', 'pizzaria', 'hambúrguer', 'hamburguer', 'hamburger', 'lanchonete', 'açaí', 'acai', 'padaria', 'sorveteri', 'confeitaria', 'churrasco', 'hamburgueria', 'churrascari', 'sushi', 'pizza', 'pastelari', 'cafeteri', 'confeiteir', 'tapioca', 'acarajé', 'acaraje'],
        data: {
          title: 'Cardápio Digital com Pedidos Online',
          desc: 'Cardápio visual, integração com WhatsApp para pedidos e destaque para promoções e horário de funcionamento.',
          badge: 'Delivery & Food Service',
          icon: 'utensils-crossed',
          cta: 'Peça pelo WhatsApp',
          name: 'Restaurante / Delivery',
          category: 'Delivery & Food Service',
          score: 84,
          scoreNote: 'Bom potencial: cardápio digital e pedidos pelo WhatsApp facilitam o pedido.'
        }
      },
      {
        keywords: ['igrej', 'templo', 'paróquia', 'paroquia', 'capela', 'culto', 'ministéri', 'ministeri', 'pastor', 'evangélic', 'evangelic', 'católic', 'catolic'],
        data: {
          title: 'Portal da Comunidade',
          desc: 'Site acolhedor com programação de cultos, eventos, mensagens e canal direto para agendar visitas ou pedir orações.',
          badge: 'Comunidade & Fé',
          icon: 'church',
          cta: 'Conheça Nossos Cultos',
          name: 'Sua Igreja',
          category: 'Comunidade & Fé',
          score: 84,
          scoreNote: 'Bom potencial: programação e conteúdo transmitem acolhimento e presença.'
        }
      },
      {
        keywords: ['professor', 'aula', 'curso', 'cursinho', 'consultor', 'treinamento', 'mentoria', 'palestra', 'escola', 'educação', 'educacao', 'ensino', 'reforço', 'reforco', 'workshop', 'idiomas', 'inglês', 'ingles'],
        data: {
          title: 'Hub de Autoridade & Cursos',
          desc: 'Landing page para cursos e consultorias, com inscrições abertas, depoimentos de alunos e conteúdo que constrói autoridade.',
          badge: 'Educação & Consultoria',
          icon: 'graduation-cap',
          cta: 'Garantir Minha Vaga',
          name: 'Escola / Consultoria',
          category: 'Educação & Consultoria',
          score: 87,
          scoreNote: 'Ótimo potencial: autoridade e inscrições abertas aumentam as matrículas.'
        }
      },
      {
        keywords: ['contábil', 'contabil', 'contador', 'contadora', 'finanças', 'financas', 'financeir', 'imposto', 'impostos', 'empréstimo', 'emprestimo', 'consórcio', 'consorcio', 'folha de pagamento', 'tributári', 'tributari', 'fiscal'],
        data: {
          title: 'Portal de Confiança Contábil',
          desc: 'Apresentação de serviços contábeis com canais de contato diretos, áreas de atuação e conteúdo que mostra domínio do assunto.',
          badge: 'Contabilidade & Finanças',
          icon: 'calculator',
          cta: 'Consultar um Contador',
          name: 'Sua Contabilidade',
          category: 'Contabilidade & Finanças',
          score: 84,
          scoreNote: 'Bom potencial: autoridade e contato fácil geram confiança no serviço.'
        }
      },
      {
        keywords: ['festa', 'evento', 'buffet', 'cerimonial', 'dj', 'organização de eventos', 'organizacao de eventos', 'decoração de festa', 'decoracao de festa', 'sonorização', 'sonorizacao', 'aniversário', 'aniversario', 'casamento', 'chá de bebê', 'cha de bebe', 'forró', 'junina'],
        data: {
          title: 'Vitrine de Eventos & Festas',
          desc: 'Portfólio de festas e eventos com galeria de fotos, pacotes, depoimentos e botão direto para fechar o orçamento pelo WhatsApp.',
          badge: 'Eventos & Festas',
          icon: 'party-popper',
          cta: 'Orçar Meu Evento',
          name: 'Seu Espaço de Eventos',
          category: 'Eventos & Festas',
          score: 87,
          scoreNote: 'Ótimo potencial: portfólio visual e orçamento rápido decidem a contratação.'
        }
      },
      {
        keywords: ['turismo', 'hotel', 'pousada', 'passeio', 'viagem', 'viagens', 'hostel', 'receptivo', 'agência de turismo', 'agencia de turismo', 'guia turístico', 'guia turistico', 'barco', 'catamarã', 'catamara', 'resort', 'chalé', 'chale', 'trilha', 'consultor de viagens', 'consultora de viagens'],
        data: {
          title: 'Portal Turístico & Hotelaria',
          desc: 'Apresentação de hospedagem e passeios com fotos, avaliações, reserva direta e WhatsApp para facilitar o contato.',
          badge: 'Turismo & Hotelaria',
          icon: 'hotel',
          cta: 'Reservar Agora',
          name: 'Sua Pousada',
          category: 'Turismo & Hotelaria',
          score: 85,
          scoreNote: 'Bom potencial: fotos e reserva direta atraem viajantes da região.'
        }
      },
      {
        keywords: ['academia', 'academias', 'treino', 'personal', 'crossfit', 'musculaç', 'musculac', 'pilates', 'ioga', 'yoga', 'esporte', 'artes marciais', 'jiu-jitsu', 'jiujitsu', 'karatê', 'karate', 'capoeira', 'futebol', 'treino funcional', 'luta', 'lutador'],
        data: {
          title: 'Hub de Academia & Esportes',
          desc: 'Estrutura para apresentar modalidades, horários, planos e resultados de alunos — com chamada para a aula experimental.',
          badge: 'Academia & Esportes',
          icon: 'dumbbell',
          cta: 'Agendar Aula Experimental',
          name: 'Sua Academia',
          category: 'Academia & Esportes',
          score: 84,
          scoreNote: 'Bom potencial: modalidades e aula experimental convertem visitantes em alunos.'
        }
      },
      {
        keywords: ['fotógraf', 'fotograf', 'fotografia', 'estúdio de fotografia', 'estudio de fotografia', 'filmagem', 'drone', 'ensai', 'câmera', 'camera', 'audiovisual', 'videomaker', 'edição de vídeo', 'edicao de video', 'making of'],
        data: {
          title: 'Vitrine Fotográfica Profissional',
          desc: 'Portfólio com galeria de fotos e vídeos, pacotes de ensaios e botão direto para reservar uma data pelo WhatsApp.',
          badge: 'Fotografia & Audiovisual',
          icon: 'camera',
          cta: 'Reservar Minha Data',
          name: 'Seu Estúdio de Fotografia',
          category: 'Fotografia & Audiovisual',
          score: 86,
          scoreNote: 'Ótimo potencial: portfólio visual é o que fecha a contratação.'
        }
      },
      {
        keywords: ['agropecuári', 'agropecuari', 'agronegócio', 'agronegocio', 'agricultur', 'fazenda', 'gado', 'pecuári', 'pecuari', 'plantio', 'colheita', 'semente', 'irrigaç', 'pesca', 'piscicultur', 'avicultur', 'apicultur', 'trator', 'sítio', 'sitio', 'produtor rural', 'produtora rural', 'leite'],
        data: {
          title: 'Portal do Agronegócio',
          desc: 'Apresentação de produtos e serviços rurais com catálogo, diferenciais da propriedade e contato direto pelo WhatsApp.',
          badge: 'Agronegócio',
          icon: 'tractor',
          cta: 'Falar com o Produtor',
          name: 'Sua Propriedade',
          category: 'Agronegócio',
          score: 85,
          scoreNote: 'Bom potencial: presença digital organiza as vendas do produtor.'
        }
      },
      {
        keywords: ['marketing digital', 'social media', 'mídias sociais', 'midias sociais', 'redes sociais', 'criação de sites', 'criacao de sites', 'inteligência artificial', 'inteligencia artificial', 'automação', 'automacao', 'tráfego pago', 'trafego pago', 'desenvolvimento de sistema', 'desenvolvimento de sistemas'],
        data: {
          title: 'Hub Digital & Automação',
          desc: 'Landing page para serviços de tecnologia e marketing, com portfólio, diferenciais e um CTA claro para agendar uma conversa.',
          badge: 'Tecnologia & Digital',
          icon: 'globe',
          cta: 'Falar com Especialista',
          name: 'Sua Agência Digital',
          category: 'Tecnologia & Digital',
          score: 88,
          scoreNote: 'Ótimo potencial: portfólio e autoridade técnica geram credibilidade.'
        }
      },
      {
        keywords: ['loja', 'vender', 'vendas', 'vendo', 'e-commerce', 'ecommerce', 'loja online', 'loja virtual', 'online', 'internet', 'shop', 'marketplace'],
        data: {
          title: 'E-commerce de Alta Conversão',
          desc: 'Design focado em produtos, com checkout otimizado, catálogo dinâmico e integração com sistemas de pagamento e logística.',
          badge: 'E-commerce',
          icon: 'shopping-bag',
          cta: 'Comprar Agora',
          name: 'Sua Loja Online',
          category: 'E-commerce',
          score: 92,
          scoreNote: 'Potencial máximo: checkout otimizado e catálogo dinâmico elevam as conversões.'
        }
      }
    ];

    // Correspondência de palavra: evita que um termo bata no meio de outra
    // palavra (ex: "ração" dentro de "decoração"). Valida que o termo vem
    // no início do texto ou depois de um caractere não-alfabético.
    function hasWordMatch(text, kw) {
      var idx = text.indexOf(kw);
      while (idx !== -1) {
        if (idx === 0 || !/[a-zà-öø-ÿ0-9]/.test(text.charAt(idx - 1))) {
          return true;
        }
        idx = text.indexOf(kw, idx + 1);
      }
      return false;
    }

    // Pontuação por palavra-chave: a categoria com mais correspondências
    // vence; zero correspondências cai na proposta genérica de presença
    // digital.
    var best = null;
    categories.forEach(function (cat) {
      var score = 0;
      cat.keywords.forEach(function (kw) {
        if (hasWordMatch(lower, kw)) {
          score += kw.indexOf(' ') !== -1 ? 2 : 1;
        }
      });
      if (!best || score > best.score) {
        best = { score: score, data: cat.data };
      }
    });

    var data = best && best.score > 0 ? best.data : {
      title: 'Plataforma Digital Profissional',
      desc: 'Uma landing page moderna com foco em captura de leads, apresentação de serviços e prova social para elevar seu posicionamento.',
      badge: 'Presença Digital',
      icon: 'briefcase',
      cta: 'Fale Conosco',
      name: 'Seu Negócio',
      category: 'Presença Digital',
      score: 82,
      scoreNote: 'Excelente potencial para crescimento digital.'
    };

    // Badge, ícone e CTA aparecem de imediato (são curtos, não precisam
    // de digitação); título e descrição são "digitados" dentro do mockup,
    // dando o efeito de site sendo gerado ao vivo.
    badge.textContent = data.badge;
    cta.textContent = data.cta;

    // Ícone: usamos a mesma biblioteca Lucide já carregada no site (a que
    // gera os ícones dos cards de "Serviços"), em vez de emoji — fica
    // visualmente consistente com o resto da página e sem a aparência
    // "aleatória" que o emoji tinha (ex: 🍢 pro espetinho).
    icon.innerHTML = '<i data-lucide="' + data.icon + '"></i>';
    if (window.lucide) {
      lucide.createIcons();
    }

    // Dashboard lateral esquerdo é personalizado junto com o mockup —
    // "Empresa analisada", categoria e potencial digital deixam de ser o
    // exemplo fixo ("Restaurante do João") e passam a refletir o que a
    // pessoa digitou.
    var bizName = document.getElementById('business-name');
    var bizCat = document.getElementById('business-category');
    var scoreEl = document.getElementById('digital-score');
    var scoreFill = document.getElementById('score-fill');
    var scoreNote = document.getElementById('score-note');
    if (bizName) bizName.textContent = data.name;
    if (bizCat) bizCat.textContent = data.category;
    if (scoreEl) scoreEl.textContent = data.score + '%';
    if (scoreFill) scoreFill.style.width = data.score + '%';
    if (scoreNote) scoreNote.textContent = data.scoreNote;

    ensurePersonalizationBadge(needs);
    ensureFeaturesLabel();

    // "Momento de destaque" do card: um glow que pulsa e se apaga,
    // marcando visualmente que essa proposta acabou de ser gerada.
    var previewCard = document.querySelector('#result .preview-card');
    if (previewCard) {
      previewCard.classList.add('just-generated');
      setTimeout(function () {
        previewCard.classList.remove('just-generated');
      }, 1800);
    }

    document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    var resultBox = document.getElementById('result');
    resultBox.classList.add('is-typing');
    await typeText(title, data.title, 28);
    await typeText(desc, data.desc, 8);
    resultBox.classList.remove('is-typing');

    // Revela o checklist de features em sequência (stagger), depois que
    // o texto principal terminou de ser "escrito".
    var features = document.querySelectorAll('.feature-item');
    features.forEach(function (item, idx) {
      item.classList.remove('is-visible');
      setTimeout(function () {
        item.classList.add('is-visible');
      }, idx * 180);
    });

    // Explicações em linguagem simples (ex: o que é SEO na prática) e o
    // teaser de expansão (redes sociais, Google) aparecem logo depois
    // do checklist terminar de se revelar.
    setTimeout(function () {
      ensureFeatureExplanations();
      ensureExpansionTeaser();
    }, features.length * 180 + 200);

    // Seta pulsante ligando o resultado ao formulário de captação —
    // aparece só depois que o checklist terminou de revelar, guiando o
    // olhar pro próximo passo (a consultoria gratuita).
    setTimeout(function () {
      ensureScrollHint();
    }, features.length * 180 + 500);
  }, 2200);
}

function handleLead(event) {
  event.preventDefault();

  var form = event.target;
  var btn = form.querySelector('.lead-btn');
  var feedback = document.getElementById('lead-feedback');
  var originalHtml = btn ? btn.innerHTML : '';

  function setFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle('is-success', type === 'success');
    feedback.classList.toggle('is-error', type === 'error');
    if (message) feedback.classList.remove('is-hidden');
  }

  // Proteção simples contra duplo clique enquanto o envio está em andamento.
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i data-lucide="loader"></i> Enviando...';
  }
  setFeedback('Enviando sua análise...');

  function restoreButton() {
    if (!btn) return;
    btn.disabled = false;
    btn.innerHTML = originalHtml;
    if (window.lucide) lucide.createIcons();
  }

  // Registra o lead no banco local (backup) e envia para o Trello
  // (quadro "EnioMaxHub", lista "Novos Leads"). Se a API falhar,
  // oferece o envio direto pelo WhatsApp para não perder o contato.
  var name = document.getElementById('lead-name').value.trim();
  var whatsapp = document.getElementById('lead-whatsapp').value.trim();

  // Contexto da análise (se o simulador já tiver sido usado) para o card
  // ficar rico de informação para o Enio ao entrar em contato.
  function getText(id) {
    var el = document.getElementById(id);
    return el ? el.textContent.trim() : '';
  }
  var needsField = document.getElementById('user-needs');
  var needs = needsField ? needsField.value.trim() : '';

  var lead = {
    ts: new Date().toISOString(),
    name: name,
    whatsapp: whatsapp,
    needs: needs,
    business: getText('business-name'),
    category: getText('business-category'),
    score: getText('digital-score'),
    structure: getText('res-title')
  };

  var LEAD_STORAGE_KEY = 'enio_maxhub_leads';

  // Persistência local: guarda o lead mesmo se a API falhar.
  // O mesmo registro transita de 'pending' para 'sent' sem duplicar.
  // Consulta no console do navegador: localStorage.getItem('enio_maxhub_leads')
  function saveLocal(status) {
    try {
      var stored = JSON.parse(localStorage.getItem(LEAD_STORAGE_KEY) || '[]');
      if (!Array.isArray(stored)) stored = [];
      var updated = false;
      for (var i = 0; i < stored.length; i++) {
        if (stored[i].ts === lead.ts) {
          stored[i].status = status;
          stored[i].retriedAt = new Date().toISOString();
          updated = true;
          break;
        }
      }
      if (!updated) {
        lead.status = status;
        lead.retriedAt = new Date().toISOString();
        stored.push(lead);
      }
      localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(stored));
    } catch (e) {
      // localStorage indisponível (modo privado): segue sem backup local.
    }
  }

  saveLocal('pending');

  // Fallback: monta link do WhatsApp do Enio com os dados do lead
  // pré-preenchidos, caso o Trello esteja indisponível.
  function whatsappFallback() {
    var msg =
      'Olá, Enio! Sou ' + lead.name + '.\n' +
      'Acabei de solicitar uma análise gratuita pelo site, mas o envio falhou. ' +
      'Meu WhatsApp é ' + lead.whatsapp + '.\n' +
      (lead.needs ? 'Negócio: ' + lead.needs + '\n' : '') +
      'Assim que puder, me chama para conversarmos!';
    var url = 'https://wa.me/558194241537?text=' + encodeURIComponent(msg);
    if (feedback) {
      feedback.textContent = 'Não foi possível salvar sua análise agora. ';
      var link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Enviar pelo WhatsApp';
      feedback.appendChild(link);
      feedback.classList.add('is-error');
      feedback.classList.remove('is-hidden');
    }
  }

  // Sem integração configurada, segue pelo WhatsApp.
  if (typeof TRELLO_CONFIG === 'undefined' || !TRELLO_CONFIG.apiKey || !TRELLO_CONFIG.token || !TRELLO_CONFIG.listId) {
    restoreButton();
    whatsappFallback();
    return;
  }

  var desc =
    'Cliente\n' +
    '- Nome: ' + lead.name + '\n' +
    '- WhatsApp: ' + lead.whatsapp + '\n' +
    '\n' +
    'Análise do Smart Preview\n' +
    '- Negócio informado: "' + lead.needs + '"\n' +
    '- Empresa analisada: ' + (lead.business || '-') + '\n' +
    '- Segmento detectado: ' + (lead.category || '-') + '\n' +
    '- Potencial digital: ' + (lead.score || '-') + '\n' +
    '- Estrutura sugerida: ' + (lead.structure || '-') + '\n' +
    '\n' +
    'Origem: EnioMaxHub — formulário "Solicitar análise inicial gratuita"';

  var params = new URLSearchParams();
  params.append('key', TRELLO_CONFIG.apiKey);
  params.append('token', TRELLO_CONFIG.token);
  params.append('idList', TRELLO_CONFIG.listId);
  params.append('name', lead.name + ' — ' + lead.whatsapp);
  params.append('desc', desc);
  params.append('pos', 'top');

  fetch('https://api.trello.com/1/cards', { method: 'POST', body: params })
    .then(function (res) {
      if (!res.ok) throw new Error('Falha ao salvar (HTTP ' + res.status + ')');
      return res.json();
    })
    .then(function () {
      saveLocal('sent');
      form.reset();
      setFeedback('Proposta enviada com sucesso! O Enio entrará em contato em breve pelo WhatsApp.', 'success');
      if (btn) {
        btn.innerHTML = '<i data-lucide="check"></i> Proposta enviada';
        if (window.lucide) lucide.createIcons();
      }
      setTimeout(restoreButton, 2500);
    })
    .catch(function (err) {
      restoreButton();
      whatsappFallback();
    });
}

/* Exemplos clicáveis do simulador: preenchem o campo para o visitante
   testar sem precisar escrever nada. */
function useExample(text) {
  var field = document.getElementById('user-needs');
  if (!field) return;
  field.value = text;
  updateNeedsCounter();
  field.focus();
}

/* Contador de caracteres do campo de descrição do simulador. */
function updateNeedsCounter() {
  var field = document.getElementById('user-needs');
  var counter = document.getElementById('needs-counter');
  if (!field || !counter) return;
  counter.textContent = field.value.length + ' / ' + field.maxLength;
}

document.addEventListener("DOMContentLoaded", function () {
  var field = document.getElementById('user-needs');
  if (!field) return;
  field.addEventListener('input', updateNeedsCounter);
});

document.addEventListener("DOMContentLoaded", function () {
    const codeLines = [
        "> input('Dificuldade: Captação de Leads')",
        "> detectando: site + SEO + WhatsApp",
        "> otimizando estrutura... [OK]",
        "> output: sistema integrado & otimizado",
        "> print('Mais clientes para a empresa!')"
    ];

    const container = document.getElementById("terminal-lines-container");
    if (!container) return;

    // Acessibilidade: com preferência por menos movimento, exibe o log completo de uma vez.
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        container.innerHTML = "";
        codeLines.forEach(function (line) {
            var lineElem = document.createElement("div");
            lineElem.className = "t-line";
            lineElem.textContent = line;
            container.appendChild(lineElem);
        });
        return;
    }

    const maxVisible = 5;
    let lineIdx = 0;

    function ensureSpace() {
        while (container.children.length >= maxVisible) {
            container.removeChild(container.firstElementChild);
        }
    }

    // Log rolante: a primeira linha sai de cima conforme novas entram embaixo.
    // O terminal nunca fica vazio entre os ciclos.
    function typeNextLine() {
        const text = codeLines[lineIdx % codeLines.length];
        lineIdx++;
        ensureSpace();

        const lineElem = document.createElement("div");
        lineElem.className = "t-line";
        container.appendChild(lineElem);

        let charIdx = 0;

        function typeChar() {
            if (charIdx < text.length) {
                lineElem.textContent += text.charAt(charIdx);
                charIdx++;
                setTimeout(typeChar, 30);
            } else {
                setTimeout(typeNextLine, 350);
            }
        }

        typeChar();
    }

    container.innerHTML = "";
    typeNextLine();
});