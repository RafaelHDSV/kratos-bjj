# Kratos BJJ

> Landing moderna da academia/time Kratos BJJ (Votorantim), com conteúdo editável pelo professor — WhatsApp e Instagram fora do funil único do Insta.

**Versão:** 1.0 (spec) · **Data:** 21/11/2026 · **Repositório:** `RafaelHDSV/kratos-bjj` (a criar, privado) · **Uso:** épico de produto; fases do roadmap viram cards de implementação · **Referências:** [Instagram oficial](https://www.instagram.com/kratosbjjvotorantim/) · [post inauguração](https://www.instagram.com/p/Dfc9-0wHxaR/)

---

## 1. Resumo executivo

A Kratos BJJ abre em **janeiro de 2027** em Votorantim, sob o professor **Rodrigo**. Hoje a divulgação e a entrada na comunidade WhatsApp passam pelo Instagram — quem não tem Insta fica de fora. Este épico entrega um **site marketing** (LP com animações e fotos) e um **CMS leve** para o professor atualizar textos e horários sem deploy, com CTAs claros para **WhatsApp** (principal) e Instagram (secundário).

| Pergunta | Resposta |
|---|---|
| Quem usa o site? | Visitantes (pais/alunos) e o professor/equipe (admin) |
| O que o visitante faz? | Conhece a academia, vê turmas/horários, entra no Zap ou no Insta |
| O que o professor faz? | Edita textos, horários e CTAs no painel; não depende de PR |
| O que fica fora da v1? | App nativo, matrícula online paga, área do aluno, blog, multi-idioma |

**Princípios**

1. **Site primeiro, rede depois** — o Instagram não é o único portão.
2. **Conteúdo vivo** — horários e textos mudam sem rebuild obrigatório.
3. **CTA óbvio** — um caminho principal (WhatsApp) acima da dobra.
4. **Leve de operar** — admin mínimo; zero CMS enterprise na v1.

---

## 2. Decisões registradas

| # | Tema | Decisão |
|---|------|---------|
| 1 | Escopo v1 | LP marketing + CMS leve (horários/textos) |
| 2 | Stack front | React 18 + Vite + TypeScript + Tailwind (padrão do dono; shadcn ok se ajudar o admin) |
| 3 | CMS | Supabase (`kratos_*`) + painel admin com auth; sem Sanity/Contentful/Notion na v1 |
| 4 | CTA | WhatsApp primário; Instagram secundário |
| 5 | Repo | `kratos-bjj`, privado; criação manual na fase 0 |
| 6 | Idioma | pt-BR apenas na v1 |
| 7 | Deploy | Vercel (padrão dos sites do dono), salvo decisão contrária na fase 0 |
| 8 | Domínio, endereço, link Zap, mídia oficial | Em aberto — gate de go-live |

---

## 3. Visão do produto

### Problema

- Entrar na comunidade WhatsApp exige Instagram; quem não tem fica excluído.
- Não há URL estável para “vender” a academia (inauguração, VIP, turmas) com visual moderno.
- Horários e textos vão mudar até e depois de jan/2027; hardcode-only vira gargalo.

### Solução

Landing pública com seções de marca, inauguração, modalidades (infantil/adulto), benefícios, horários e CTAs. Conteúdo chave vem do CMS (Supabase). Admin autenticado para o professor/Rafael.

### Fora do escopo (v1)

- Pagamento, planos cobrados, gateway, matrícula financeira.
- Login de aluno, progresso, faixas, ranking.
- App mobile, PWA offline-first, push.
- Blog/notícias, i18n, integração automática com Instagram API.
- Criar o repositório GitHub nesta spec (só na implementação, com override explícito).

---

## 4. Arquitetura

```
kratos-bjj/
  src/
    pages/          # LP pública + /admin/*
    components/     # seções da LP, motion
    lib/supabase/   # client anon + admin
  docs/             # living docs após scaffold
```

| Camada | Tecnologia |
|--------|------------|
| Front | React + Vite + TS + Tailwind |
| Dados | Supabase (Postgres + Auth) |
| Host | Vercel |
| Assets | imagens otimizadas (repo ou Storage Supabase) |

**Fluxo**

1. Visitante abre a LP → lê conteúdo público (anon key / RLS read).
2. Clica WhatsApp (link configurado) ou Instagram.
3. Admin autentica → edita seções/horários → grava em `kratos_*` → LP reflete sem novo deploy (salvo assets novos no bundle).

---

## 5. Especificação detalhada

### 5.1 Landing (público)

Seções mínimas (ordem sugerida; copy editável via CMS onde marcado):

| Seção | Conteúdo | Editável CMS |
|-------|----------|--------------|
| Hero | Marca **Kratos BJJ**, headline, sub (Votorantim / inauguração), CTA WhatsApp | textos + CTA URL |
| Inauguração / VIP | Jan/2027, condições fundadores, lista VIP (encaminha Zap/Insta) | textos |
| Modalidades | Infantil e adulto; iniciantes e experientes | textos |
| Benefícios | Disciplina, autoconfiança, defesa pessoal, anti-bullying | textos |
| Horários | Manhã / tarde / noite (grade) | **sim — grade** |
| Professor / equipe | Rodrigo + equipe (bio curta) | textos |
| Galeria | Fotos (placeholders até mídia oficial) | URLs/Storage |
| Rodapé | Instagram, WhatsApp, endereço quando houver | links |

Requisitos de UX:

- Primeira viewport: marca forte + 1 headline + 1 frase + grupo de CTA + visual dominante (ver regra de design frontend do hub quando implementar).
- Motion intencional (2–3), sem poluir.
- Mobile-first; performance de LP (imagens lazy, LCP ok).

Contexto público de partida (não inventar além disto sem confirmação do professor):

- Insta: https://www.instagram.com/kratosbjjvotorantim/
- Inauguração prevista: janeiro de 2027
- Liderança: Professor Rodrigo e equipe
- Local: Votorantim (região de Sorocaba)

### 5.2 CMS leve (admin)

- Rotas `/admin` (ou equivalente) protegidas por Supabase Auth.
- Contas: Rafael + professor (e opcionalmente 1 assistente); sem self-signup público.
- Entidades mínimas:
  - `kratos_site_copy` — chaves de texto por seção
  - `kratos_schedules` — dia, faixa etária/turma, horário início/fim, observações
  - `kratos_links` — whatsapp_url, instagram_url, maps_url (quando houver)
- RLS: leitura pública só do necessário à LP; escrita só `authenticated` com role admin.
- Sem WYSIWYG pesado na v1: campos texto + lista de horários.

### 5.3 CTAs

- Primário: abrir WhatsApp (`wa.me` / link de comunidade) em nova aba.
- Secundário: Instagram oficial.
- Gate de deploy: **não** publicar produção com placeholder de WhatsApp — campo obrigatório preenchido.

### 5.4 Conteúdo e mídia

- Até o professor enviar fotos/logo: placeholders alinhados à marca (evitar stock genérico de academia).
- Não copiar assets do Instagram sem autorização explícita do professor.

---

## 6. Mecanismos compartilhados

Não se aplica a pacotes Vieira internos na v1. Reutilizar apenas padrões do dono (scaffold Vite, living docs, Supabase compartilhado ou projeto dedicado — decidir na fase 0 se `kratos_*` vive no Supabase já usado ou num projeto isolado; **recomendação:** projeto Supabase dedicado à academia para isolar dados de terceiros).

---

## 7. Instalação e distribuição

| Item | Valor |
|------|--------|
| Repo | `RafaelHDSV/kratos-bjj` (privado) |
| Package manager | Yarn |
| Node | >= 22 (padrão Vieira) |
| Env | `.env.example` com `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`; secrets só no painel Vercel |
| Deploy | Preview por PR; produção no domínio escolhido |

---

## 8. Roadmap

- [ ] **Fase 0 — Fundação** (~0,5–1 d): criar repo, scaffold, Supabase, auth admin, env, living docs. Estimativa: 1 dia.
- [ ] **Fase 1 — LP estática com content layer** (~2–3 d): seções, motion, CTAs, horários lidos do CMS (seed inicial). Estimativa: 2–3 dias.
- [ ] **Fase 2 — Admin CMS** (~1–2 d): CRUD textos, grade de horários, links. Estimativa: 1–2 dias.
- [ ] **Fase 3 — Go-live** (~0,5–1 d): domínio, mídia oficial, WhatsApp real, QA mobile, handoff ao professor. Estimativa: 1 dia.

Cada fase vira card próprio quando for para **A fazer**.

---

## 9. Critérios de aceite

- [ ] LP pública carrega no mobile e desktop com marca, headline, CTA WhatsApp e link Instagram.
- [ ] Grade de horários e textos das seções principais vêm do Supabase (não só hardcoded).
- [ ] Admin autenticado consegue alterar um texto e um horário e ver o resultado na LP sem novo deploy de código.
- [ ] Produção não sobe com URL de WhatsApp placeholder.
- [ ] Repo `kratos-bjj` privado com `.env.example` (sem segredos) e docs mínimos (`docs/context.md`).
- [ ] Sem matrícula paga, área do aluno ou blog na v1.

---

## 10. Riscos e mitigações

| Risco | Mitigação |
|-------|-----------|
| Link WhatsApp / endereço atrasam | Gate explícito no go-live; staging com avisos |
| Professor não usa o admin | UX mínima + handoff guiado (5 min) na fase 3 |
| Mídia fraca até inauguração | Placeholders + seção galeria opcional até assets oficiais |
| Confusão com outras academias “Kratos” | Copy e SEO locais (“Votorantim”, Rodrigo, Insta oficial) |
| Dados de academia no Supabase compartilhado | Preferir projeto Supabase dedicado (fase 0) |

---

## 11. Evolução futura

- Formulário lista VIP com e-mail/telefone persistido.
- Página de planos/valores.
- Integração Instagram (embed oficial) ou Google Maps.
- Multi-idioma; blog; matrícula online.
- App / área do aluno.

---

## 12. Anexo

- Instagram: https://www.instagram.com/kratosbjjvotorantim/
- Brief original na issue RafaelHDSV/kratos-bjj#1 do board.
- Pesquisa web pública (nov/2026): pouca presença além do Instagram; não usar dados de outras academias “Kratos” (ex.: Manaus) neste produto.

*Documento vivo — atualizar quando domínio, endereço, WhatsApp ou escopo de CMS mudarem.*

