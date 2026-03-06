# 🚀 GUIA COMPLETO: Publicar no GitHub Pages

## 📌 Resumo Rápido (6 Passos)

```
1. Crie repositório no GitHub
2. Configure Git localmente
3. Faça push dos arquivos
4. Ative GitHub Pages nas settings
5. Aguarde ativação (1-10 minutos)
6. Seu site está online!
```

---

## 📋 PASSO 1: Preparar Máquina Local

### A. Instalar Git (se não tiver)

1. Vá para: https://git-scm.com/download
2. Baixe e instale (Windows)
3. Abra PowerShell e teste:
```bash
git --version
```

### B. Configurar Identificação Git (primeira vez)

```bash
git config --global user.name "Daniel Viezer"
git config --global user.email "seu.email@example.com"
```

---

## 🌐 PASSO 2: Criar Repositório no GitHub

### Instruções Passo a Passo:

1. **Vá para:** https://github.com/new
2. **Preencha o formulário:**
   - Repository name: `hai-logistics-platform`
   - Description: "Plataforma Educacional Hai Logistics"
   - **Público (Public)** - para aparecer no GitHub Pages
   - ⚠️ **NÃO marque** "Initialize this repository with README"
3. **Clique:** "Create repository"

### Resultado:
Você verá a URL do repositório:
```
https://github.com/SEU-USUARIO/hai-logistics-platform
```

---

## 💻 PASSO 3: Fazer Upload dos Arquivos

### Abra PowerShell ou Git Bash:

```bash
# 1. Navegar para a pasta do projeto
cd "c:\Users\DanielViezer-HaiLogi\OneDrive - Hai Logistics\Área de Trabalho\python123"

# 2. Inicializar Git
git init

# 3. Adicionar arquivos
git add .

# 4. Fazer commit
git commit -m "Initial commit: Plataforma Educacional Hai Logistics"

# 5. Renomear branch (garante que seja 'main')
git branch -M main

# 6. Conectar ao repositório REMOTO (IMPORTANTE: substitua a URL!)
git remote add origin https://github.com/SEU-USUARIO/hai-logistics-platform.git

# 7. Fazer PUSH
git push -u origin main
```

### Entenda cada comando:

| Comando | O que faz |
|---------|-----------|
| `git init` | Cria repositório Git local |
| `git add .` | Prepara todos os arquivos para commit |
| `git commit -m "..."` | Salva os arquivos com mensagem |
| `git branch -M main` | Nomeia branch como "main" |
| `git remote add origin [URL]` | Conecta ao GitHub |
| `git push -u origin main` | Envia arquivos para GitHub |

---

## ⚙️ PASSO 4: Ativar GitHub Pages

### Via Settings:

1. **Vá para:** Seu repositório no GitHub
2. **Clique:** Settings (engrenagem - canto superior direito)
3. **No menu esquerdo:** Procure por "Pages"
4. **Em "Build and deployment":**
   - Source: **Deploy from a branch** (dropdown)
   - Branch: **main** | **/ (root)**
5. **Salve:** O GitHub vai processar

### Aguarde...

⏳ Pode levar de 1 a 10 minutos para ficar ativo.

---

## ✅ PASSO 5: Verificar se Funcionou

Seu site estará em:

```
https://SEU-USUARIO.github.io/hai-logistics-platform/
```

Se não aparecer:
1. Atualize a página (Ctrl + Shift + R)
2. Aguarde mais alguns minutos
3. Verifique se o branch está em Settings > Pages

---

## 📝 PASSO 6: Fazer Atualizações

Sempre que você quiser fazer mudanças:

```bash
# 1. Faça suas alterações nos arquivos

# 2. Adicione mudanças
git add .

# 3. Confirme as mudanças
git commit -m "Descrição clara da mudança"

# 4. Envie para GitHub
git push
```

**O site vai atualizar automaticamente em poucos segundos!**

---

## 🆘 Solução de Problemas

### ❌ "Repository not found"
**Solução:** Verifique a URL do repositório
```bash
git remote -v
# Visualiza qual URL está configurada
```

### ❌ "Permission denied (publickey)"
**Solução:** Configure autenticação SSH ou usa token pessoal
```bash
# Alternativa: use URL HTTPS com token
# https://TOKEN@github.com/usuario/repo.git
```

### ❌ "Site não aparece após 10 minutos"
**Solução:**
1. Vá em Settings > Pages
2. Verifique se Source está como "Deploy from a branch"
3. Verifique se Branch é "main" e folder é "/ (root)"

### ❌ "Links quebrados no site"
**Solução:**
1. Verifique se nomes de arquivo estão corretos
2. Teste localmente: `python -m http.server 8000`
3. GitHub Pages é case-sensitive em URLs

---

## 🎯 Checklist Final

Antes de considerar pronto:

- [ ] Repositório criado no GitHub
- [ ] Arquivos enviados com git push
- [ ] GitHub Pages ativado em Settings
- [ ] Site acessível em https://usuario.github.io/repository
- [ ] Links funcion ando (navegação funcionando)
- [ ] Arquivos CSS carregando corretamente
- [ ] JavaScript funcionando (acordeon, abas, etc)
- [ ] Testado em mobile (responsivo)

---

## 📱 Testar Responsividade

Abra seu site no navegador e aperte **F12** para abrir DevTools:

1. **Abra DevTools** (F12)
2. **Toggle Device Toolbar** (Ctrl + Shift + M)
3. **Teste em diferentes tamanhos:**
   - Mobile (320px)
   - Tablet (768px)
   - Desktop (1920px+)

---

## 💾 Backup e Controle de Versão

Para gerenciar versões do seu site:

```bash
# Ver histórico de mudanças
git log

# Ver status atual
git status

# Ver diferenças
git diff

# Reverter última mudança
git revert HEAD
```

---

## 🔐 Boas Práticas

✅ **Faça:**
- Faça commits frequentes com mensagens claras
- Teste localmente antes de fazer push
- Use `.gitignore` para excluir arquivos desnecessários
- Documente mudanças importantes

❌ **Evite:**
- Não faça push de arquivos pessoais/sensíveis
- Não ignore mensagens de erro do Git
- Não faça commits com mensagens vazias
- Não use usernames/senhas em URLs

---

## 📚 Recursos Úteis

- [Documentação GitHub Pages](https://docs.github.com/en/pages)
- [Git Cheat Sheet](https://training.github.com)
- [Troubleshooting GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-common-issues-with-github-pages)

---

## 🎉 Parabéns!

Seu site está online. Agora:

1. **Divulgue seu site:** Compartilhe a URL
2. **Faça melhorias:** Edite segundo necessário
3. **Acompanhe:** Monitore feedback dos usuários
4. **Escale:** Adicione mais conteúdo no futuro

---

**Desenvolvido com ❤️ para o sucesso da Hai Logistics**

**Data:** 6 de março de 2026
