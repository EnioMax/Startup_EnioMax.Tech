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

    var data;

    if (lower.includes('advogado') || lower.includes('direito') || lower.includes('jurídic')) {
      data = {
        title: 'Portal de Autoridade Jurídica',
        desc: 'Uma estrutura focada em transmitir confiança, com áreas para especialidades, blog jurídico e agendamento de consultas via WhatsApp.',
        badge: 'Jurídico',
        icon: 'scale',
        cta: 'Fale com um Advogado'
      };
    } else if (lower.includes('moda') || lower.includes('roupa') || lower.includes('vestuário') || lower.includes('vestuario') || lower.includes('boutique') || lower.includes('confecç')) {
      data = {
        title: 'Vitrine Digital de Moda',
        desc: 'Catálogo visual dos looks, coleções em destaque e compra facilitada direto pelo WhatsApp ou checkout online.',
        badge: 'Moda & Vestuário',
        icon: 'shirt',
        cta: 'Ver Coleção'
      };
    } else if (lower.includes('beleza') || lower.includes('cosmétic') || lower.includes('cosmetic') || lower.includes('estétic') || lower.includes('salão') || lower.includes('salao') || lower.includes('maquiag')) {
      data = {
        title: 'Vitrine de Beleza & Estética',
        desc: 'Catálogo de produtos ou serviços, agendamento online e destaque para promoções e pacotes especiais.',
        badge: 'Beleza & Estética',
        icon: 'sparkles',
        cta: 'Agendar Horário'
      };
    } else if (lower.includes('cama') || lower.includes('mesa e banho') || lower.includes('enxoval') || lower.includes('decora') || lower.includes('utilidades domésticas') || lower.includes('casa e ')) {
      data = {
        title: 'Catálogo para o Lar',
        desc: 'Vitrine de produtos para casa, com categorias organizadas, promoções em destaque e pedido direto pelo WhatsApp.',
        badge: 'Casa & Decoração',
        icon: 'sofa',
        cta: 'Ver Catálogo'
      };
    } else if (lower.includes('loja') || lower.includes('vender') || lower.includes('e-commerce') || lower.includes('ecommerce')) {
      data = {
        title: 'E-commerce de Alta Conversão',
        desc: 'Design focado em produtos, com checkout otimizado, catálogo dinâmico e integração com sistemas de pagamento e logística.',
        badge: 'E-commerce',
        icon: 'shopping-bag',
        cta: 'Comprar Agora'
      };
    } else if (lower.includes('restaurante') || lower.includes('comida') || lower.includes('delivery') || lower.includes('espetinho') || lower.includes('lanche') || lower.includes('marmita') || lower.includes('marmitex') || lower.includes('cardápio') || lower.includes('cardapio')) {
      data = {
        title: 'Cardápio Digital com Pedidos Online',
        desc: 'Cardápio visual, integração com WhatsApp para pedidos e destaque para promoções e horário de funcionamento.',
        badge: 'Delivery & Food Service',
        icon: 'utensils-crossed',
        cta: 'Peça pelo WhatsApp'
      };
    } else if (lower.includes('clínica') || lower.includes('clinica') || lower.includes('médic') || lower.includes('medic') || lower.includes('saúde') || lower.includes('saude') || lower.includes('consultório') || lower.includes('consultorio') || lower.includes('dentista')) {
      data = {
        title: 'Portal de Autoridade em Saúde',
        desc: 'Estrutura voltada à confiança, com apresentação de especialidades, agendamento online e conteúdo educativo para pacientes.',
        badge: 'Saúde',
        icon: 'stethoscope',
        cta: 'Agendar Consulta'
      };
    } else {
      data = {
        title: 'Plataforma Digital Profissional',
        desc: 'Uma landing page moderna com foco em captura de leads, apresentação de serviços e prova social para elevar seu posicionamento.',
        badge: 'Presença Digital',
        icon: 'briefcase',
        cta: 'Fale Conosco'
      };
    }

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
  // Ponto de integração futura: enviar para o Trello (banco de leads) ou API própria.
  alert('Proposta enviada com sucesso! O Enio entrará em contato em breve pelo WhatsApp.');
  event.target.reset();
}

document.addEventListener("DOMContentLoaded", function () {
    const codeLines = [
        "> input('Dificuldade: Captação de Leads')",
        "> processing... [OK]",
        "> output: sistema integrado & otimizado",
        "> print('Mais clientes para a empresa!')"
    ];

    const container = document.getElementById("terminal-lines-container");
    if (!container) return;

    let lineIdx = 0;

    function runTerminal() {
        container.innerHTML = "";
        lineIdx = 0;
        typeNextLine();
    }

    function typeNextLine() {
        if (lineIdx >= codeLines.length) {
            setTimeout(runTerminal, 3500);
            return;
        }

        const textToType = codeLines[lineIdx];
        const lineElem = document.createElement("div");
        lineElem.className = "t-line";
        container.appendChild(lineElem);

        let charIdx = 0;

        function typeChar() {
            if (charIdx < textToType.length) {
                lineElem.textContent += textToType.charAt(charIdx);
                charIdx++;
                setTimeout(typeChar, 35);
            } else {
                lineIdx++;
                setTimeout(typeNextLine, 800);
            }
        }

        typeChar();
    }

    runTerminal();
});