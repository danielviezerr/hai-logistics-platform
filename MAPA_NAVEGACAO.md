# 🗺️ MAPA DE NAVEGAÇÃO DO SITE

## 🌐 Fluxo de Usuário e Páginas

```
┌─────────────────────────────────────────────────────┐
│                   HOMEPAGE                          │
│              (index.html - RAIZ)                    │
│         Bem-vindo à Plataforma                      │
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │ 📺 TUTORIAIS │  │ 📖 CARTILHA  │  │ 🎓 CURSO│  │
│  │ Operacionais │  │ Interativa   │  │Procomex │  │
│  └──────┬───────┘  └──────┬───────┘  └────┬────┘  │
└─────────┼──────────────────┼─────────────────┼────┘
          │                  │                 │
          ▼                  ▼                 ▼
┌──────────────────┐ ┌───────────────┐ ┌──────────────┐
│  TUTORIAIS PAGE  │ │ CARTILHA PAGE │ │  CURSO PAGE  │
│ pages/tutoriais  │ │ pages/cartilha│ │ pages/curso  │
│                  │ │                │ │              │
│ ├─🔐 DUE        │ │ ├─Mod 1       │ │ ├─Mod 1     │
│ ├─🚢 Embarques  │ │ ├─Mod 2       │ │ ├─Mod 2     │
│ ├─📝 Rastreio   │ │ ├─Mod 3       │ │ ├─Mod 3     │
│ ├─✈️ Aéreo      │ │ ├─Mod 4       │ │ ├─Mod 4     │
│ └─Mais...       │ │ ├─Mod 5       │ │ └─Mod 5     │
│                  │ │ └─Mod 6       │ │              │
└──────┬───────────┘ └───────┬───────┘ └──────┬───────┘
       │                     │                 │
       ▼                     ▼                 ▼
┌──────────────────┐ ┌────────────────┐ ┌───────────┐
│ TUTORIAL SPECIFIC│ │ CONTEÚDO MÓDULO│ │CONTEÚDO  │
│ pages/tutorial-* │ │ (tabs + cards) │ │MÓDULO    │
│                  │ │                │ │(abas)    │
│ • DUE            │ │ Abas dinâmicas │ │          │
│ • Embarques      │ │ Acordeons      │ │Acordeons │
│ • Outros...      │ │ Cards          │ │Cards     │
└──────┬───────────┘ └────────────────┘ └─────┬────┘
       │                                       │
       └───────────────────┬───────────────────┘
                           │
                           ▼
                    ┌─────────────────┐
                    │  VOLTAR/NAVEGAR │
                    │   (sempre link  │
                    │   para index)   │
                    └─────────────────┘
```

---

## 📄 Estrutura de Páginas

### 1. Homepage (index.html)
```
┌─ Header (Nav)
├─ Hero Section ("Bem-vindo")
├─ 3 Cards Principais
│  ├─ Card: Tutoriais → Link para pages/tutoriais.html
│  ├─ Card: Cartilha → Link para pages/cartilha-importacao.html
│  └─ Card: Curso → Link para pages/curso-procomex.html
├─ Benefícios (4 módulos)
├─ Timeline (5 passos)
├─ Alert Informativo
└─ Footer
```

### 2. Tutoriais (pages/tutoriais.html)
```
┌─ Header (Nav com link de volta: ../index.html)
├─ Título "Tutoriais Operacionais"
├─ Grid de Cards (8 tutoriais)
│  ├─ Card: DUE → Link para tutorial-due.html
│  ├─ Card: Embarques → Link para tutorial-embarques.html
│  ├─ Card: Rastreio → "Em construção"
│  ├─ Card: Aéreo → "Em construção"
│  └─ ...mais 4 cards
├─ Descrição de cada tutorial
└─ Footer
```

### 3. Tutorial Específico (pages/tutorial-due.html, etc)
```
┌─ Header (Nav)
├─ Título do Tutorial
├─ Módulos Estruturados
│  ├─ Módulo 1: Conceitos
│  ├─ Módulo 2: Como fazer
│  ├─ Módulo 3: Exemplos
│  └─ Módulo 4: Checklist
├─ Acordeons (expandir/recolher)
├─ Cards explicativos
├─ Botão: "← Voltar aos Tutoriais"
└─ Footer
```

### 4. Cartilha (pages/cartilha-importacao.html)
```
┌─ Header (Nav)
├─ Título "Cartilha Importação"
├─ Abas Dinâmicas (6 módulos)
│  ├─ Aba 1: Conceitos Básicos
│  │    └─ Cards + Acordeons
│  ├─ Aba 2: Documentos
│  │    └─ Cards + Acordeons
│  ├─ Aba 3: Processos
│  │    └─ Timeline + Cards
│  ├─ Aba 4: Impostos
│  │    └─ Tabelas + Cards
│  ├─ Aba 5: Despacho
│  │    └─ Flowchart + Cards
│  └─ Aba 6: Casos Especiais
│       └─ Cards + Acordeons
├─ Botão: "← Voltar à Home"
└─ Footer
```

### 5. Curso Procomex (pages/curso-procomex.html)
```
┌─ Header (Nav)
├─ Título "Curso Procomex"
├─ Abas Dinâmicas (5 módulos)
│  ├─ Aba 1: O que é Procomex?
│  │    ├─ Conteúdo teórico
│  │    └─ Botão: "Marcar como Concluído"
│  ├─ Aba 2: Abertura de DI
│  │    ├─ Passo-a-passo
│  │    └─ Botão: "Marcar como Concluído"
│  ├─ Aba 3: Análise de Impostos
│  │    ├─ Cálculos
│  │    └─ Botão: "Marcar como Concluído"
│  ├─ Aba 4: Conferência Aduaneira
│  │    ├─ Canais (verde/amarelo/vermelho)
│  │    └─ Botão: "Marcar como Concluído"
│  └─ Aba 5: Pagamento e Liberação
│       ├─ Última etapa
│       └─ Botão: "FINALIZAR E OBTER CERTIFICADO"
├─ Barra de Progresso (0% → 100%)
├─ Botão: "← Voltar à Home"
└─ Footer
```

---

## 🔗 Caminhos de Navegação

### Da Homepage (index.html):
```
index.html
  ├─ <a href="pages/tutoriais.html">
  ├─ <a href="pages/cartilha-importacao.html">
  └─ <a href="pages/curso-procomex.html">
```

### De qualquer página em /pages/:
```
pages/algo.html
  ├─ <a href="../index.html"> (volta)
  ├─ <a href="tutoriais.html"> (outras páginas)
  ├─ <a href="cartilha-importacao.html">
  └─ <a href="curso-procomex.html">
```

---

## 🎯 Componentes Interativos

### Acordeon (Click para expandir)
```
┌─────────────────────┐
│ ▶ Título (fechado) │
└─────────────────────┘

(Click)
    ▼

┌─────────────────────┐
│ ▼ Título (aberto)  │
├─────────────────────┤
│ Conteúdo detalhado  │
│ ...                 │
│ ...                 │
└─────────────────────┘
```

### Abas Dinâmicas (Click para trocar)
```
┌────────┬────────┬────────┐
│ Aba 1  │ Aba 2  │ Aba 3  │  ← Click em qualquer
├────────┴────────┴────────┤
│                          │
│   Conteúdo Aba 1         │  ← Muda instantaneamente
│   ...                    │
└──────────────────────────┘
```

### Cards Informativos
```
┌────────────────────────┐
│  📝 TÍTULO DA SEÇÃO    │
├────────────────────────┤
│  Descrição ou conteúdo │
│  • Ponto 1             │
│  • Ponto 2             │
│  • Ponto 3             │
├────────────────────────┤
│    [Botão de Ação]     │
└────────────────────────┘
```

---

## 🌍 Responsividade

```
DESKTOP (1920px+)
┌─────────────────────────────┐
│     Header NavBar Completa  │
├─────────────────────────────┤
│                             │
│    Grid 3 Colunas           │
│  [Card] [Card] [Card]       │
│                             │
│    Conteúdo Full Width      │
└─────────────────────────────┘

TABLET (768px+)  
┌───────────────────┐
│   Header Mobile   │
├───────────────────┤
│                   │
│  Grid 2 Colunas   │
│  [Card] [Card]    │
│  [Card] [Card]    │
└───────────────────┘

MOBILE (320px+)
┌──────────────┐
│ Header/Menu  │
├──────────────┤
│              │
│ Grid 1 Col   │
│   [Card]     │
│   [Card]     │
│   [Card]     │
└──────────────┘
```

---

## 🎨 Fluxo de Cores

```
TEMA CORPORATIVO:
┌─────────────┐
│ Azul Escuro │ #003366  - ← Primária (headers, backgrounds)
├─────────────┤
│ Laranja     │ #FF8C00  - ← Destaque (botões, ícones)
├─────────────┤
│ Branco      │ #FFFFFF  - ← Texto principal
├─────────────┤
│ Cinza Claro │ #F5F5F5  - ← Backgrounds suaves
├─────────────┤
│ Preto       │ #1A1A1A  - ← Hover effects
└─────────────┘

Cards mudam de cor ao:
• Hover (ficar mais claro)
• Click (efeito de seleção)
• Ativo (destaque laranja)
```

---

## 🚀 Fluxo de Carregamento

```
1. Usuário acessa: https://usuario.github.io/hai-logistics-platform/

2. Servidor retorna: index.html

3. Browser renderiza:
   ├─ Parse HTML
   ├─ Carrega css/styles.css (paralelo)
   ├─ Carrega js/main.js (paralelo)
   └─ Renderiza página

4. JavaScript inicializa:
   ├─ initAccordion()
   ├─ initTabs()
   ├─ initButtons()
   ├─ initScrollAnimations()
   └─ initParallaxEffect()

5. Página interativa! ✨
```

---

## ✅ Validação de Navegação

Teste todos os links:

```
Homepage (index.html)
├─ [Link Início] → index.html ✓
├─ [Link Tutoriais] → pages/tutoriais.html ✓
├─ [Link Cartilha] → pages/cartilha-importacao.html ✓
├─ [Link Curso] → pages/curso-procomex.html ✓
└─ [Card Links] → pages/*.html ✓

Página de Tutoriais (pages/tutoriais.html)
├─ [Link Home] → ../index.html ✓
├─ [Link Tutorial 1] → tutorial-due.html ✓
├─ [Link Tutorial 2] → tutorial-embarques.html ✓
└─ [Link Footer] → links diversos ✓

Estrutura: VALIDADA ✓
Navegação: FUNCIONAL ✓
```

---

**Estrutura Finalizada:** 6 de março de 2026
**Pronto para GitHub Pages:** ✅ SIM
