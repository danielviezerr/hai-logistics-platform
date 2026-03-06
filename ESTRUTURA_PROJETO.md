# 📂 ESTRUTURA DO PROJETO - VISUAL

## 🎯 Organização dos Arquivos

```
hai-logistics-platform/
│
├── 📄 index.html                    ← 🏠 PÁGINA INICIAL (Entrada principal)
│   └── Contém: Hero, Cards, Timeline
│
├── 📁 css/
│   └── 🎨 styles.css               ← Todos os estilos (cores, animações, responsivo)
│
├── 📁 js/
│   └── ⚙️ main.js                   ← Interatividade (acordeon, abas, etc)
│
├── 📁 pages/                        ← Páginas adicionais (subpáginas)
│   ├── tutoriais.html              ← Lista de tutoriais disponíveis
│   ├── tutorial-due.html           ← Aprenda sobre DUE
│   ├── tutorial-embarques.html     ← Como consultar embarques
│   ├── cartilha-importacao.html    ← Cartilha completa (6 módulos)
│   ├── curso-procomex.html         ← Curso Procomex (5 módulos)
│   └── modulos/                    ← (Vazio - para futuras expansões)
│
├── 📁 assets/                       ← Pasta para imagens/recursos futuros
│   └── (vazio - pronto para imagens)
│
├── 📋 .gitignore                    ← Arquivos que Git vai ignorar
├── 📄 README.md                     ← Documentação principal
└── 📄 GITHUB_PAGES_GUIDE.md         ← Guia de publicação
```

---

## 🔗 Como os Arquivos se Conectam

```
index.html (RAIZ)
    ├── Carrega: css/styles.css
    ├── Carrega: js/main.js
    └── Links para:
        ├── pages/tutoriais.html
        ├── pages/cartilha-importacao.html
        └── pages/curso-procomex.html

pages/*.html (SUBPÁGINAS)
    ├── Carrega: ../css/styles.css
    ├── Carrega: ../js/main.js
    └── Links para:
        ├── ../index.html (volta para home)
        └── tutorial-*.html (links locais)
```

---

## 📊 Tamanho e Estrutura de Cada Arquivo

| Arquivo | Tamanho | Função | Modificável |
|---------|---------|--------|-------------|
| **index.html** | ~5 KB | Página inicial | ✅ Sim |
| **styles.css** | ~30 KB | Estilos e animações | ✅ Sim |
| **main.js** | ~15 KB | Interatividade | ✅ Sim |
| **tutoriais.html** | ~10 KB | Lista de tutoriais | ✅ Sim |
| **cartilha-importacao.html** | ~50 KB | Conteúdo cartilha | ✅ Sim |
| **curso-procomex.html** | ~40 KB | Conteúdo curso | ✅ Sim |
| **tutorial-due.html** | ~15 KB | Conteúdo tutorial | ✅ Sim |

---

## 🎯 Caminhos Relativos (IMPORTANTES!)

### Na Raiz (index.html):
```html
<link rel="stylesheet" href="css/styles.css">     ✅ CORRETO
<script src="js/main.js"></script>                ✅ CORRETO
<a href="pages/tutoriais.html">                   ✅ CORRETO
```

### Nas Subpáginas (pages/algo.html):
```html
<link rel="stylesheet" href="../css/styles.css">  ✅ CORRETO
<script src="../js/main.js"></script>             ✅ CORRETO
<a href="../index.html">                          ✅ CORRETO
<a href="tutorial-due.html">                      ✅ CORRETO
```

---

## ✅ Verificação pré-GitHub Pages

- ✅ **CSS carrega?** Abra index.html - vê cores azuis e laranja?
- ✅ **JS funciona?** Clique em acordeons - expandem?
- ✅ **Links funcionam?** Clique em botões - navegam?
- ✅ **Mobile?** Diminui janela - site se adapta?
- ✅ **Caminhos?** Todos os arquivos existem?

---

## 🚀 Próxima Etapa

1. Teste tudo localmente
2. Siga o GITHUB_PAGES_GUIDE.md
3. Seu site estará online em ~5 minutos!

---

**Status:** ✅ Pronto para GitHub Pages
**Última verificação:** 6 de março de 2026
