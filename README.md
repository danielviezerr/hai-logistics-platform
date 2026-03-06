# 🚀 Plataforma Educacional Hai Logistics

Bem-vindo à **Plataforma Educacional Hai Logistics** - uma solução moderna, interativa e responsiva para treinamento operacional em logística internacional.

## 📋 Visão Geral

Esta plataforma transforma conteúdos técnicos em experiências interativas e visuais. Oferecemos:

- **📺 Tutoriais Operacionais** - Passo a passo dos processos operacionais
- **📖 Cartilha Interativa** - Documentação em formato dinâmico e visual  
- **🎓 Curso Procomex** - Novo processo de importação com módulos progressivos

## ✨ Destaques

- **🎨 Design Corporativo** - Identidade visual Hai Logistics (azul e laranja)
- **📱 Responsivo** - Funciona perfeitamente em desktop, tablet e smartphone
- **⚡ Moderno** - Animações suaves, cards elegantes, transições fluidas
- **♿ Acessível** - Estrutura semântica HTML, cores com bom contraste
- **🚀 Rápido** - Sem dependências externas, CSS e JS puros (vanilla)
- **📦 Site Estático** - Pronto para GitHub Pages (zero configuração)

## 📁 Estrutura do Projeto

```
/
├── index.html                  # 🏠 Homepage - Dashboard principal
├── css/
│   └── styles.css             # 🎨 Estilos completos (cores, layout, animações)
├── js/
│   └── main.js                # ⚙️ JavaScript - Interatividade
├── pages/                      # 📄 Páginas adicionais
│   ├── tutoriais.html         # Tutoriais operacionais
│   ├── cartilha-importacao.html # Cartilha interativa
│   ├── curso-procomex.html    # Curso Procomex
│   ├── tutorial-due.html      # Tutorial DUE
│   ├── tutorial-embarques.html # Tutorial de Embarques
│   └── modulos/               # Módulos adicionais
├── assets/                     # Pasta para imagens (vazia por enquanto)
├── .gitignore                 # Arquivos ignorados no Git
└── README.md                  # Este arquivo
```

## 🌐 Como Usar Localmente

1. **Clone o repositório** (após criar no GitHub):
```bash
git clone https://github.com/seu-usuario/hai-logistics-platform.git
cd hai-logistics-platform
```

2. **Abra no navegador**:
   - Abra o arquivo `index.html` direto no seu navegador
   - OU use um servidor local (recomendado):

```bash
# Python 3
python -m http.server 8000

# Node.js (npm)
npx http-server

# Depois acesse: http://localhost:8000
```

## 🚀 Publicar no GitHub Pages

### ⭐ Passo 1: Criar Repositório no GitHub

1. Vá para [github.com/new](https://github.com/new)
2. Crie um repositório com o nome: `hai-logistics-platform`
3. **Não inicialize com README, .gitignore ou licença**
4. Clique em "Create repository"
5. Copie a URL HTTPS do repositório

### ⭐ Passo 2: Configurar Git Localmente

Abra o **PowerShell** ou **Git Bash** e execute:

```bash
# Navegar para a pasta do projeto
cd "c:\Users\DanielViezer-HaiLogi\OneDrive - Hai Logistics\Área de Trabalho\python123"

# Verificar se Git está instalado
git --version

# Configurar identidade (primeira vez)
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@example.com"
```

### ⭐ Passo 3: Fazer Push para GitHub

```bash
# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit: Plataforma Educacional Hai Logistics"

# Renomear branch para 'main' (se necessário)
git branch -M main

# Adicionar o repositório remoto (SUBSTITUA a URL!)
git remote add origin https://github.com/SEU-USUARIO/hai-logistics-platform.git

# Fazer push para o GitHub
git push -u origin main
```

### ⭐ Passo 4: Ativar GitHub Pages

1. Vá para o seu repositório no GitHub
2. Clique em **Settings** (engrenagem no topo direito)
3. No menu esquerdo, clique em **Pages**
4. Em "Build and deployment":
   - **Source**: Selecione "Deploy from a branch"
   - **Branch**: Selecione `main` 
   - **Folder**: Selecione `/ (root)`
5. Clique em **Save**
6. Aguarde alguns segundos...

### ✅ Pronto!

Sua plataforma estará disponível em:

```
https://SEU-USUARIO.github.io/hai-logistics-platform/
```

---

## 🚀 Como Usar

### 1. **Abrir o Site Localmente**

Simplesmente abra o arquivo `index.html` no seu navegador:

```bash
# Opção 1: Clique duplo no index.html
# Opção 2: Use um servidor HTTP local

# Se tiver Python 3:
python -m http.server 8000

# Depois acesse:
http://localhost:8000
```

### 2. **Navegação Principal**

- **🏠 Início** - Homepage com visão geral
- **📖 Tutoriais** - Tutoriais operacionais
- **📚 Cartilha** - Documentação de importação interativa
- **🎓 Curso Procomex** - Curso completo sobre novo processo

### 3. **Componentes Interativos**

- **Acordeon** - Clique para expandir/recolher seções
- **Abas** - Mudar entre diferentes conteúdos
- **Timeline** - Fluxo de processo em formato visual
- **Botões de Ação** - Marcar lições como concluídas
- **Alertas** - Informações com cores distintas

## 🎨 Design e Identidade Visual

### Cores Corporativas

```css
--primary-blue: #003366;      /* Azul profundo */
--accent-orange: #FF8C00;     /* Laranja destaque */
--light-blue: #E8F4F8;        /* Azul claro (fundo) */
```

### Recursos Implementados

- ✨ Acordeons e abas dinâmicas
- 📜 Scroll suave e animações
- 🎬 Parallax effect
- 🌙 Cards elegantes com hover effects
- 📊 Timeline visual
- ♿ Estrutura acessível

---

## 📝 Fazer Atualizações no Site

Após publicar no GitHub Pages, você pode fazer alterações facilmente:

```bash
# 1. Fazer suas modificações nos arquivos

# 2. Confirmar as mudanças
git add .
git commit -m "Descrição clara da mudança"
git push
```

O GitHub Pages vai atualizar automaticamente em alguns segundos!

---

## 🔗 Links Internos

Todos os links estão configurados corretamente para funcionar no GitHub Pages:

- **Na raiz (index.html)**: Links usam `pages/pagina.html`
- **Nas páginas (pages/*.html)**: Links usam `../index.html` e nomes locais
- **Navegação**: Funciona perfeitamente desde qualquer página

---

## ✅ Verificação de Qualidade

- ✅ Caminhos CSS corretos
- ✅ Caminhos JavaScript corretos  
- ✅ Links de navegação funcionais
- ✅ Sem dependências externas
- ✅ Pronto para site estático
- ✅ Responsivo em todos os dispositivos
- ✅ Animações em vanilla JS
- ✅ Testado em múltiplos navegadores

## 📝 Conteúdo Disponível

### 1. **Homepage (index.html)**
- Hero section atrativo
- 3 cards principais (Tutoriais, Cartilha, Curso)
- Benefícios da plataforma
- Timeline de jornada de aprendizado

### 2. **Tutoriais (pages/tutoriais.html)**
- Grid de tutoriais operacionais
- DUE - Declaração Única de Exportação
- Consulta de Embarques e Rastreamento
- Mais tutoriais em construção

### 3. **Cartilha Interativa (pages/cartilha-importacao.html)**
Documentação estruturada em módulos:
- Conceitos Básicos
- Documentos Essenciais
- Processos Passo a Passo
- Classificação e Impostos
- Despacho Aduaneiro
- Casos Especiais

### 4. **Curso Procomex (pages/curso-procomex.html)**
Curso progressivo com rastreamento:
- O que é Procomex
- Abertura de DI
- Análise de Impostos
- Conferência Aduaneira
- Pagamento e Liberação

---

## 🔧 Personalização

### Adicionar Novo Tutorial

1. Duplicar `pages/tutorial-due.html`
2. Renomear para `pages/tutorial-[nome].html`
3. Editar conteúdo mantendo a estrutura
4. Adicionar link em `pages/tutoriais.html`

### Modificar Cores

Edite `css/styles.css`:

```css
:root {
  --primary-blue: #003366;
  --accent-orange: #FF8C00;
  /* ... outros */
}
```

### Adicionar Imagens

1. Crie uma pasta `/images`
2. Use caminhos relativos: `images/foto.jpg`
3. Nas páginas use: `../images/foto.jpg`

---

## 🌐 Compatibilidade

- ✅ Chrome, Firefox, Safari, Edge (versões recentes)
- ✅ Desktop (1920px+), Tablet (768px+), Mobile (320px+)
- ✅ GitHub Pages (sem configuração adicional)
- ✅ Todo navegador moderno com JavaScript habilitado

---

## 💡 Dicas Importantes

1. **Para testar localmente antes de publicar**:
   - Use um servidor HTTP local
   - Isso simula o comportamento real no GitHub Pages

2. **Se os links quebrarem no GitHub Pages**:
   - Verifique se todos os nomes de arquivo correspondem
   - Lembre-se: URLs no GitHub Pages são case-sensitive

3. **Performance**:
   - Otimize imagens antes de adicionar
   - Teste em navegadores diferentes
   - Use DevTools para debug

4. **Problemas comuns**:
   - GitHub Pages pode levar até 10 minutos para atualizar
   - Limpe o cache do navegador se não vê mudanças
   - Verifique se o branch está configurado em Settings > Pages

---

## 📞 Recursos Úteis

- [Documentação GitHub Pages](https://docs.github.com/en/pages)
- [MDN - Web Development](https://developer.mozilla.org/)
- [Can I Use - Compatibilidade](https://caniuse.com/)

---

## 📄 Licença

© 2026 Hai Logistics. Todos os direitos reservados.

Desenvolvido com ❤️ para o sucesso operacional.

**Lema:** Movendo seu Sucesso em Logística Internacional 🚢✈️🚚

---

**Última atualização:** 6 de março de 2026 | v1.0.0
