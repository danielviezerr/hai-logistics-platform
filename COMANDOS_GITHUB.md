# 🎯 COMANDOS PRONTOS PARA COPIAR E COLAR

## ⚠️ LEIA PRIMEIRO!

1. **Substitua `SEU-USUARIO`** pela sua username do GitHub
2. **Substitua a URL** pela URL do seu repositório
3. **Copie um comando por vez** dentro do PowerShell/Git Bash

---

## 🔴 PASSO 1: Preparar Git (PRIMEIRA VEZ APENAS)

Se você **nunca usou Git antes**, execute:

```bash
git config --global user.name "Daniel Viezer"
git config --global user.email "seu.email@example.com"
```

---

## 📍 PASSO 2: Navegar para Pasta do Projeto

```bash
cd "c:\Users\DanielViezer-HaiLogi\OneDrive - Hai Logistics\Área de Trabalho\python123"
```

---

## ✅ PASSO 3: Inicializar Git (PRIMEIRA VEZ)

```bash
git init
```

---

## 📦 PASSO 4: Adicionar Todos os Arquivos

```bash
git add .
```

---

## 💾 PASSO 5: Fazer Primeiro Commit

```bash
git commit -m "Initial commit: Plataforma Educacional Hai Logistics"
```

---

## 🔄 PASSO 6: Renomear Branch para 'main'

```bash
git branch -M main
```

---

## 🔗 PASSO 7: Conectar ao Repositório (EDITE A URL!)

```bash
git remote add origin https://github.com/SEU-USUARIO/hai-logistics-platform.git
```

**⚠️ IMPORTANTE:** Substitua `SEU-USUARIO` pelo seu username do GitHub!

Exemplo se seu usuário é "danielviezer":
```bash
git remote add origin https://github.com/danielviezer/hai-logistics-platform.git
```

---

## 🚀 PASSO 8: Fazer Push para GitHub

```bash
git push -u origin main
```

Se pedir autenticação, faça login com sua conta GitHub.

---

## ✅ PRONTO! AGORA:

1. Vá para: **https://github.com/SEU-USUARIO/hai-logistics-platform**
2. Clique em **Settings**
3. Clique em **Pages** (no menu esquerdo)
4. Em "Source", selecione: **Deploy from a branch**
5. Em "Branch", selecione: **main** | **/ (root)**
6. Clique em **Save**

Seu site estará online em: **https://seu-usuario.github.io/hai-logistics-platform/**

---

## 📝 PARA FAZER ATUALIZAÇÕES DEPOIS:

Sempre que quiser atualizar o site:

```bash
# Faça suas mudanças nos arquivos...

# Depois:
git add .
git commit -m "Descrição da mudança"
git push
```

---

## 🔍 COMANDOS ÚTEIS DE DIAGNÓSTICO

### Ver se está conectado ao GitHub:
```bash
git remote -v
```

### Ver status dos arquivos:
```bash
git status
```

### Ver histórico de commits:
```bash
git log
```

### Ver diferenças:
```bash
git diff
```

---

## 🆘 ERROS COMUNS E SOLUÇÕES

### ❌ "fatal: not a git repository"
```bash
# Solução: Você não rodou `git init` 
# Execute:
git init
```

### ❌ "fatal: 'origin' does not appear to be a 'git' repository"
```bash
# Solução: URL incorreta ou não configurada
# Execute:
git remote -v
# Se não aparecer, configure:
git remote add origin https://github.com/SEU-USUARIO/hai-logistics-platform.git
```

### ❌ "Permission denied (publickey)"
```bash
# Solução: GitHub não reconhece você
# Use token em vez de senha:
# 1. Gere token em: https://github.com/settings/tokens
# 2. Na URL, use:
# https://TOKEN@github.com/SEU-USUARIO/hai-logistics-platform.git
```

### ❌ "The repository already exists"
```bash
# Solução: Git já foi iniciado aqui
# Verifique com:
git status

# Se quiser reiniciar:
rm -r .git
git init
```

---

## 📋 CHECKLIST FINAL

Antes de considerar completo:

```
[ ] Criei repositório no GitHub
[ ] Executei: git init
[ ] Executei: git add .
[ ] Executei: git commit -m "..."
[ ] Executei: git branch -M main
[ ] Executei: git remote add origin [URL]
[ ] Executei: git push -u origin main
[ ] Ativei GitHub Pages em Settings
[ ] Site está online em: https://usuario.github.io/hai-logistics-platform/
[ ] Links funcionam
[ ] CSS carrega (vê cores?)
[ ] JavaScript funciona (pode expandir acordeon?)
```

---

## 🎯 RESUMO RÁPIDO (COPIE E COLE)

```bash
cd "c:\Users\DanielViezer-HaiLogi\OneDrive - Hai Logistics\Área de Trabalho\python123"
git init
git add .
git commit -m "Initial commit: Plataforma Educacional Hai Logistics"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/hai-logistics-platform.git
git push -u origin main
```

**Depois:** Ative GitHub Pages na aba Settings > Pages!

---

**Desenvolvido com ❤️** | Hai Logistics | 2026
