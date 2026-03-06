/**
 * HAI LOGISTICS - PLATAFORMA EDUCACIONAL
 * Script Principal - Interatividade Premium e Dinamismo Ultra
 */

// ============================================
// INICIALIZAÇÕES E DOM READY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Plataforma Educacional Hai Logistics carregada com Premium Design');
  
  // Inicializar componentes
  initAccordion();
  initTabs();
  initButtons();
  initScrollAnimations();
  updateActiveNav();
  initParallaxEffect();
  initHoverEffects();
  initSmoothScroll();
});

// ============================================
// EFEITO PARALLAX SUAVE
// ============================================

function initParallaxEffect() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  if (parallaxElements.length === 0) return;
  
  window.addEventListener('scroll', () => {
    parallaxElements.forEach(element => {
      const scrollPosition = window.scrollY;
      const speed = element.getAttribute('data-parallax') || 0.5;
      element.style.transform = `translateY(${scrollPosition * speed}px)`;
    });
  });
}

// ============================================
// HOVER EFFECTS PREMIUM
// ============================================

function initHoverEffects() {
  // Efeito de seguir mouse em elementos especiais
  const hoverElements = document.querySelectorAll('.card');
  
  hoverElements.forEach(element => {
    element.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) * 0.05;
      const rotateY = (centerX - x) * 0.05;
      
      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    element.addEventListener('mouseleave', function() {
      this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });
}

// ============================================
// SCROLL SUAVE
// ============================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

// ============================================
// ACORDEON - EXPANDIR/RECOLHER CONTEÚDO
// ============================================

function initAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const accordionItem = this.closest('.accordion-item');
      const isActive = accordionItem.classList.contains('active');
      
      // Fechar todos os outros itens com animação
      const otherItems = document.querySelectorAll('.accordion-item.active');
      otherItems.forEach(item => {
        if (item !== accordionItem) {
          item.classList.remove('active');
        }
      });
      
      // Toggle o item atual
      accordionItem.classList.toggle('active');
      
      // Feedback visual
      showNotification('✓ Seção atualizada', 'success');
    });
  });
}

// ============================================
// ABAS - MUDAR CONTEÚDO EM ABAS
// ============================================

function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tabGroup = this.closest('.tabs-container');
      
      if (!tabGroup) return;
      
      // Remover classe 'active' de todos os botões e conteúdos
      const allButtons = tabGroup.querySelectorAll('.tab-button');
      const allContents = tabGroup.querySelectorAll('.tab-content');
      
      allButtons.forEach(btn => btn.classList.remove('active'));
      allContents.forEach(content => content.classList.remove('active'));
      
      // Adicionar classe 'active' ao botão clicado
      this.classList.add('active');
      
      // Mostrar conteúdo correspondente
      const tabName = this.getAttribute('data-tab');
      const tabContent = tabGroup.querySelector(`[data-tab-content="${tabName}"]`);
      
      if (tabContent) {
        tabContent.classList.add('active');
      }
    });
  });
}

// ============================================
// BOTÕES - AÇÕES DE CLIQUE
// ============================================

function initButtons() {
  const buttons = document.querySelectorAll('.btn-action');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Feedback visual de clique
      const action = this.getAttribute('data-action');
      const target = this.getAttribute('data-target');
      
      if (action === 'scroll-to') {
        scrollToElement(target);
      } else if (action === 'open-modal') {
        openModal(target);
      } else if (action === 'toggle') {
        toggleElement(target);
      }
    });
  });
}

// ============================================
// ANIMAÇÕES AO SCROLL
// ============================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Adicionar delay baseado na posição
        const delay = index * 100;
        setTimeout(() => {
          entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
          entry.target.classList.add('animated');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observar elementos com classe 'animate-on-scroll'
  document.querySelectorAll('.animate-on-scroll').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
  });
}

// ============================================
// NAVEGAÇÃO ATIVA
// ============================================

function updateActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.style.color = '#FF8C00';
      link.style.fontWeight = '700';
    }
  });
}

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

/**
 * Scroll suave até elemento
 */
function scrollToElement(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Toggle visibilidade de elemento
 */
function toggleElement(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.style.display = element.style.display === 'none' ? 'block' : 'none';
  }
}

/**
 * Abrir modal (simulado)
 */
function openModal(content) {
  alert('📚 Conteúdo: ' + content);
}

/**
 * Copiar texto para clipboard
 */
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification('✓ Copiado para área de transferência!', 'success');
  });
}

/**
 * Mostrar notificação temporária
 */
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    background-color: ${type === 'success' ? '#27AE60' : '#3498DB'};
    color: white;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 9999;
    animation: slideInDown 0.3s ease-out;
  `;
  
  document.body.appendChild(notification);
  
  // Remover após 3 segundos
  setTimeout(() => {
    notification.style.animation = 'slideInDown 0.3s ease-out reverse';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

/**
 * Contar elementos
 */
function countElements(selector) {
  return document.querySelectorAll(selector).length;
}

/**
 * Traçar progresso do curso
 */
class ProgressTracker {
  constructor(courseId) {
    this.courseId = courseId;
    this.storageKey = `hai_progress_${courseId}`;
  }
  
  setProgress(percentage) {
    localStorage.setItem(this.storageKey, percentage);
    this.updateUI();
  }
  
  getProgress() {
    return parseInt(localStorage.getItem(this.storageKey) || 0);
  }
  
  updateUI() {
    const progressBars = document.querySelectorAll(`[data-course="${this.courseId}"]`);
    progressBars.forEach(bar => {
      const progress = this.getProgress();
      bar.style.width = progress + '%';
      bar.textContent = progress + '%';
    });
  }
  
  markLessonComplete(lessonId) {
    const completedKey = `${this.storageKey}_lessons`;
    const completed = JSON.parse(localStorage.getItem(completedKey) || '[]');
    
    if (!completed.includes(lessonId)) {
      completed.push(lessonId);
      localStorage.setItem(completedKey, JSON.stringify(completed));
      this.updateUI();
    }
  }
  
  isLessonComplete(lessonId) {
    const completedKey = `${this.storageKey}_lessons`;
    const completed = JSON.parse(localStorage.getItem(completedKey) || '[]');
    return completed.includes(lessonId);
  }
}

// ============================================
// INTEGRAÇÕES E INTERATIVIDADE AVANÇADA
// ============================================

/**
 * Busca interativa
 */
function initSearch() {
  const searchInput = document.querySelector('.search-input');
  
  if (!searchInput) return;
  
  searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const results = document.querySelectorAll('[data-searchable]');
    
    results.forEach(result => {
      const text = result.textContent.toLowerCase();
      result.style.display = text.includes(searchTerm) ? 'block' : 'none';
    });
  });
}

/**
 * Filtrar conteúdo por categoria
 */
function filterByCategory(category) {
  const items = document.querySelectorAll('[data-category]');
  
  items.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    item.style.display = category === 'all' || itemCategory === category ? 'block' : 'none';
  });
}

// Inicializar busca quando página carregar
document.addEventListener('DOMContentLoaded', initSearch);

// ============================================
// EXPORTAR PARA OUTRAS PÁGINAS
// ============================================

// Adicionar evento de clique de ripple em botões
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    ripple.style.width = ripple.style.height = '20px';
    ripple.style.left = (e.clientX - rect.left - 10) + 'px';
    ripple.style.top = (e.clientY - rect.top - 10) + 'px';
    ripple.style.background = 'rgba(255,255,255,0.5)';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.transform = 'scale(1)';
    ripple.style.animation = 'ripple-animation 0.6s ease-out';
    ripple.style.left = e.offsetX + 'px';
    ripple.style.top = e.offsetY + 'px';
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Adicionar animação suave de entrada de página
window.addEventListener('load', () => {
  document.body.style.animation = 'fadeIn 0.8s ease-out';
});

// Monitorar scroll para ativar efeitos
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateScrollEffects();
      ticking = false;
    });
    ticking = true;
  }
});

function updateScrollEffects() {
  // Efeito suave no header ao rolar
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 15px 40px rgba(0, 31, 63, 0.35)';
  } else {
    header.style.boxShadow = '0 10px 30px rgba(0, 31, 63, 0.25)';
  }
}

// Adicionar tooltips automáticos
document.querySelectorAll('[data-tooltip]').forEach(element => {
  element.addEventListener('mouseenter', function() {
    const tooltip = document.createElement('div');
    tooltip.textContent = this.getAttribute('data-tooltip');
    tooltip.style.cssText = `
      position: absolute;
      background: rgba(0, 31, 63, 0.95);
      color: white;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 12px;
      z-index: 10000;
      pointer-events: none;
      animation: slideInUp 0.3s ease-out;
      white-space: nowrap;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = this.getBoundingClientRect();
    tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
    
    this.addEventListener('mouseleave', () => tooltip.remove(), { once: true });
  });
});

// Função para animação de bounce suave
function addBounceEffect(element) {
  element.style.animation = 'bounce 0.6s ease-in-out';
}

// Sistema de temas (Light/Dark) - opcional
function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  showNotification(`Tema ${isDark ? 'Escuro' : 'Claro'} ativado`, 'success');
}

// Carregar tema preferido
(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
})();

window.educationPlatform = {
  ProgressTracker,
  copyToClipboard,
  showNotification,
  scrollToElement,
  filterByCategory,
  toggleElement,
  countElements,
  toggleTheme,
  addBounceEffect
};

console.log('✓ Scripts carregados: acordeon, abas, animações, busca, microinterações premium');
