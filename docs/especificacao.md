# Especificação

> **Para que serve:** o que Kratos BJJ faz hoje para um humano — escopo de produto, não epic de board.
> **Fonte da verdade:** telas, fluxos e regras implementadas no código.
> **Relacionados:** [context](context.md) · [regras-de-negocio](regras-de-negocio.md) · [frontend](frontend.md)

**Ano:** 2026

## Objetivo

Landing da academia **Kratos BJJ** (Votorantim) para atrair alunos e pais até a inauguração (jan/2027), com CTA WhatsApp/Instagram e apresentação clara de horários, professor e localização. O professor (via admin) atualiza links, preços, grade e foto sem novo deploy.

## O que existe hoje

- Landing: hero, fundadores, benefícios, grade Dom–Sáb, professor, preços, local/mapa, FAQ, FAB WhatsApp
- CMS autenticado (`/login` → `/admin`): links, preços, horários, foto do professor
- Textos de marketing fixos em `src/content/site.ts`

## O que não faz

- Matrícula online, pagamento ou área do aluno
- Edição de textos da LP pelo admin
- Feed Instagram / galeria de equipe

## Critérios de qualidade

- Tom direto e espartano; turmas nomeadas (Nogi, Adulto, Infantil, Feminino)
- CTA WhatsApp como caminho principal; sem promessas que o CMS não sustenta
- Grade legível (hora cheia, início/fim no card, linha “agora”)
