# Ponto Zero — Landing Page

Landing page do produto Ponto Zero (Marcus Ribeiro · Estratégia de marca para personal chefs).

## Deploy no Vercel

### Caminho 1 — Drag & Drop (mais rápido)

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Arraste esta pasta inteira pra área de upload
3. Clique em **Deploy**
4. Pronto — URL gerada em ~30s

### Caminho 2 — CLI

```bash
npm i -g vercel
vercel
```

### Caminho 3 — GitHub + Vercel (auto-deploy)

1. Crie um repositório no GitHub e dê push nesta pasta
2. No Vercel: **Add New → Project → Import** o repo
3. Cada `git push` re-publica automaticamente

## Estrutura

```
Ponto Zero.html      ← arquivo principal
styles.css           ← design tokens + componentes
hooks.jsx            ← scroll/reveal/counter hooks
sections-top.jsx     ← Nav, Hero, Marquee, Intro, Pain
sections-mid.jsx     ← Solution, Benefits, Offer, Proof, Nicollas Gallery
sections-bot.jsx     ← Objections, Guarantee, Urgency, FAQ, CTA, Footer
app.jsx              ← composição
smooth.js            ← smooth scroll + cursor + checkout
assets/              ← imagens (Marcus + projeto Nícollas + logo)
vercel.json          ← config de cache
```

## Domínio próprio

No painel do Vercel: **Settings → Domains → Add**. Configure DNS no provedor (registro CNAME apontando para `cname.vercel-dns.com`).

## Notas técnicas

- JSX é compilado no navegador via Babel standalone (boa pra prototipagem; em larga escala vale a pena migrar pra Vite/build estático)
- Smooth scroll + cursor custom só rodam em desktop com pointer fino
- Todos os CTAs apontam para `https://pay.hub.la/RXtgAeYzo4vN6Llr5ijc`
