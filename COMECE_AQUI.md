# ⚡ GUIA RÁPIDO - O QUE FAZER AGORA

## 3 PASSOS PARA COLOCAR SEU SITE ONLINE

### ✅ PASSO 1: Criar Repositório (2 minutos)

1. Vá para: **https://github.com/new**
2. Digite: Repository name = `hai-logistics-platform`
3. Selecione: **Public** (não marque as opções de inicialização)
4. Clique: **Create repository**
5. **Copie a URL HTTPS** (azul, tipo: `https://github.com/SEU-USUARIO/hai-logistics-platform.git`)

---

### ✅ PASSO 2: Enviar Arquivos para GitHub (3 minutos)

Abra **PowerShell** e execute (copie e cole cada linha):

```bash
cd "c:\Users\DanielViezer-HaiLogi\OneDrive - Hai Logistics\Área de Trabalho\python123"
```

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Initial commit: Plataforma Educacional Hai Logistics"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/SEU-USUARIO/hai-logistics-platform.git
```

*⚠️ Substitua a URL pela que você copiou!*

```bash
git push -u origin main
```

Se pedir autenticação, use sua conta GitHub.

---

### ✅ PASSO 3: Ativar GitHub Pages (1 minuto)

1. Vá para: **Seu repositório no GitHub**
2. Clique: **Settings** (engrenagem)
3. Menu esquerdo: **Pages**
4. Em "Source":
   - Selecione: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
5. Clique: **Save**

**Pronto! Aguarde 1-10 minutos...**

---

## 🎉 DONE!

Seu site estará em:

```
https://SEU-USUARIO.github.io/hai-logistics-platform/
```

---

## 🚨 ERROS COMUNS

| Problema | Solução |
|----------|---------|
| "Repository not found" | Verifique a URL e copie novamente |
| "Permission denied" | Use sua senha GitHub ou token |
| Site não aparece | Aguarde 10 minutos e limpe cache (Ctrl+Shift+Del) |
| Links quebrados | Todos os links estão corretos, não se preocupa! |

---

## 🔧 SE DER PROBLEMA

### Abra um novo terminal e execute:

```bash
cd "c:\Users\DanielViezer-HaiLogi\OneDrive - Hai Logistics\Área de Trabalho\python123"
git remote -v
```

Se não vir nada parecido com `https://github.com...`, rode:

```bash
git remote add origin https://github.com/SEU-USUARIO/hai-logistics-platform.git
git push -u origin main
```

---

## 📞 SUPORTE RÁPIDO

**Lembre:** 
- GitHub Pages é GRÁTIS
- Funciona com site estático
- Seu projeto está 100% pronto
- Seguir os 3 passos = sucesso garantido

---

**Comece AGORA! Leva 5 minutos no total!** ⏱️

Hai Logistics © 2026
