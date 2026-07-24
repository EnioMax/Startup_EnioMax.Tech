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
})();

/* ------------------------------- Smart Preview ------------------------------- */
/* Globais porque o HTML as chama via onclick/onsubmit. */

function simulateSite() {
  var needsField = document.getElementById('user-needs');
  var needs = needsField ? needsField.value.trim() : '';

  if (!needs) {
    alert('Por favor, descreva o seu negócio para simularmos.');
    return;
  }

  document.getElementById('simulador-form-step').style.display = 'none';
  document.getElementById('loading').style.display = 'block';

  setTimeout(function () {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('result').style.display = 'block';

    var title = document.getElementById('res-title');
    var desc = document.getElementById('res-desc');
    var lower = needs.toLowerCase();

    if (lower.includes('advogado') || lower.includes('direito')) {
      title.innerText = 'Portal de Autoridade Jurídica';
      desc.innerText = 'Uma estrutura focada em transmitir confiança, com áreas para especialidades, blog jurídico e agendamento de consultas via WhatsApp.';
    } else if (lower.includes('loja') || lower.includes('vender')) {
      title.innerText = 'E-commerce de Alta Conversão';
      desc.innerText = 'Design focado em produtos, com checkout otimizado, catálogo dinâmico e integração com sistemas de pagamento e logística.';
    } else if (lower.includes('restaurante') || lower.includes('comida') || lower.includes('delivery')) {
      title.innerText = 'Cardápio Digital com Pedidos Online';
      desc.innerText = 'Cardápio visual, integração com WhatsApp para pedidos e destaque para promoções e horário de funcionamento.';
    } else if (lower.includes('clínica') || lower.includes('médic') || lower.includes('saúde') || lower.includes('consultório')) {
      title.innerText = 'Portal de Autoridade em Saúde';
      desc.innerText = 'Estrutura voltada à confiança, com apresentação de especialidades, agendamento online e conteúdo educativo para pacientes.';
    } else {
      title.innerText = 'Plataforma Digital Profissional';
      desc.innerText = 'Uma landing page moderna com foco em captura de leads, apresentação de serviços e prova social para elevar seu posicionamento.';
    }

    document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 2000);
}

function handleLead(event) {
  event.preventDefault();
  // Ponto de integração futura: enviar para o Trello (banco de leads) ou API própria.
  alert('Proposta enviada com sucesso! O Enio entrará em contato em breve pelo WhatsApp.');
  event.target.reset();
}