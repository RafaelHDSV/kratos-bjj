# Catálogo de skills

> **Para que serve:** explicar, para uma pessoa, o que cada uma das 23 skills do hub faz, quando pedir,
> o que ela entrega e o que ela se recusa a fazer.
> **Fonte da verdade:** `.ai/skills/<nome>/SKILL.md`. Se este catálogo e a skill discordarem, a skill vence.
> **Relacionados:** `CLAUDE.md` Parte 4 (índice de roteamento para a IA), `ATTRIBUTION.md` (origem das
> skills adaptadas), `.ai/README.md` (como criar uma skill).

## Como as skills funcionam

- **Você não precisa chamar pelo nome.** Cada skill tem uma `description` que a IA usa para decidir
  sozinha quando carregá-la: "revisar PR core#9210" já aciona `pr-review`. Chamar pelo nome
  (`/pr-review`, "usa a skill X") também funciona e força a escolha.
- **Uma fonte, três cópias.** As skills vivem em `.ai/skills/`. O `vieira ai build` gera as três pastas
  de IA (Claude Code, Cursor e opencode), e o `vieira ai push` publica tudo em `PERSONAL-Vieira/templates/ai/`.
  Editar uma cópia gerada não adianta: o próximo build sobrescreve.
- **Travas valem mais que skills.** Nenhuma skill autoriza commit, push, criação de repositório ou
  escrita no GitHub por conta própria (`CLAUDE.md` § 1.3). As que tocam o GitHub dizem exatamente qual
  verbo o seu pedido libera.
- **Saída em pt-BR.** Tudo o que a skill escreve para uma pessoa sai em português; as instruções
  internas das skills são em inglês.

## Por intenção

| Eu quero… | Skill |
|---|---|
| Revisar um PR, ou limpar minha fila de reviews | [`pr-review`](#pr-review) |
| Portar um PR mergeado da `main` para as branches de ambiente | [`cherry-pick-env-prs`](#cherry-pick-env-prs) |
| Fazer commit | [`commit`](#commit) (que roda [`ship-gate`](#ship-gate) antes) |
| Perguntar qualquer coisa sobre a AGX: regra de negócio, como funciona, onde mexer, processo, quem conhece | [`agx-oracle`](#agx-oracle) |
| Saber o que uma feature AGX faz e quais repos ela toca | [`feat-map-consult`](#feat-map-consult) |
| Decidir para quem vai um ticket | [`ticket-triage`](#ticket-triage) |
| Estimar o prazo de um card (e comentar no board com `--comment`) | [`card-estimate`](#card-estimate) |
| Achar o próximo card de um dev | [`new-task`](#new-task) |
| Escrever um card de spec (board AGX, pessoal, ou fila inbox do Project Vieira) | [`spec-cards`](#spec-cards) |
| Montar uma wiki ou diagramas a partir de markdown | [`md-to-wiki`](#md-to-wiki) |
| Formatar a daily | [`daily-standup`](#daily-standup) |
| Formatar notas da reunião de engajamento Órion | [`engagement-meeting`](#engagement-meeting) |
| Preparar ou debrief da apresentação de projeto de estagiário (URL ou anotações) | [`intern-project-presentation`](#intern-project-presentation) |
| Criar marca, nome, paleta, guia de marca | [`branding`](#branding) |
| Criar logo, favicon, marca gráfica | [`logo`](#logo) |
| Polir UI local sem cara de IA | [`frontend-design`](#frontend-design) |
| Auditar a interface antes de publicar | [`ui-audit`](#ui-audit) |
| Validar a implementação contra a especificação, em contexto fresco | [`spec-verify`](#spec-verify) |
| Escrever ou repaginar um README (pt-BR + inglês, com telas) | [`readme`](#readme) |
| Post para o LinkedIn (brief ou fila Publicação) | [`linkedin-posts`](#linkedin-posts) |
| Priorizar ou calibrar escopo pelo meu perfil | [`rafael-profile`](#rafael-profile) |

---

## Revisão, Git e CI

### `pr-review`

**Para quê.** Revisar PRs com o rigor de um revisor humano e registrar tudo num markdown que você lê
antes de decidir no GitHub.

**Quando pedir.** "revisar PR AGX-Software/core#9210", uma URL de PR, "limpa minha inbox de reviews"
(Flow B, todos os PRs com review pedido para você), "self-review" / "calibrar" (Flow C, compara as suas
reviews publicadas com os artefatos locais e ajusta o perfil de calibração).

**O que entrega.** Um arquivo por PR em `.reviews/<data>-<repo>-pr-<N>.md`, com resumo, RCs, melhorias,
perguntas, veredito preliminar e um `Texto para colar` por achado. Uma segunda revisão do mesmo PR
atualiza o mesmo arquivo e guarda a versão anterior no histórico.

**Flags.**

| Flag | Efeito |
|---|---|
| `--force` / `refazer` | Reanalisa mesmo que o PR não tenha mudado desde a última revisão |
| `--comment` | Depois do markdown, publica os achados como **pending review** (rascunho só seu, sem veredito). Se o PR não mudou desde a revisão anterior, reaproveita o artefato em vez de pular. Antes de tudo, verifica se já existe um rascunho seu no PR — se existir, avisa e não publica |
| `--estrutura` | Acrescenta a lente de manutenção/arquitetura, fora do fluxo padrão |

**Comportamentos que vale saber.** Se o PR não mudou desde a última revisão, a skill não gasta tokens
e devolve o artefato existente (`skipped_same_head`). PR para branch produtiva passa pelo gate de
paridade com os PRs de HML que **você** aprovou: com cobertura ≥ 90%, revisa só as linhas órfãs. O mesmo
vale entre irmãos produtivos: aprovou o de `production` no commit atual, e os de `production-server`,
`production-hooks`, `jobs`… saem em forma curta, conferindo também o que o irmão tem e este não. Num lote
com todos os irmãos e nenhum aprovado, um vira âncora e os outros ficam `aguardando_ancora`. Código
removido recebe escrutínio extra (de onde veio, quando, em qual PR). Arquivos temporários (diffs,
payloads) ficam fora do repositório e são apagados ao fim.

**Travas.** Nunca aprova, pede mudanças, comenta, submete ou faz merge. O veredito é seu. Com
`--comment`, o único verbo liberado é criar o rascunho — e a flag precisa estar no pedido daquele turno.

### `cherry-pick-env-prs`

**Para quê.** Portar PRs já mergeados na `main` para as branches de ambiente (`production`,
`production-server`, `production-selfcontract`, `jobs`) com `git cherry-pick -m 1`, resolvendo
conflitos sem trazer código alheio.

**Quando pedir.** "cherry-pick do PR X para production", "abre os PRs de ambiente", "analisa a
divergência entre a main e os PRs produtivos".

**O que entrega.** Branches e PRs em **draft** por ambiente; no modo de análise, a comparação de
linhas e arquivos entre a `main` e os PRs produtivos.

**O que ela barra.** Nenhum push sai sem três gates: `scripts/port-purity.mjs` (o diff do port tem
de estar contido no diff do PR de origem, e uma linha removida que o PR não removeu bloqueia), o
compile do CI do repo (`yarn tsc` no core) e os testes da área portada. PR com CI vermelho não é
entregue como pronto. Os gates nasceram das RCs do core#9255.

**Travas.** Pedir o porte é o que libera o push e a abertura do draft. Merge, "ready for review",
aprovação, comentário e reviewers continuam dependendo de pedido explícito.

### `commit`

**Para quê.** Fazer o commit que você pediu, com mensagem no estilo do `git log` do repositório,
explicando o **porquê**.

**Quando pedir.** "commita isso", "faz o commit", "escreve a mensagem de commit".

**O que entrega.** O commit local, depois de rodar o [`ship-gate`](#ship-gate). Sem push, a menos que
você peça. Sem nenhuma menção a IA na mensagem (sem `Co-Authored-By`).

### `ship-gate`

**Para quê.** Portão de qualidade antes de um commit ou push que **você já pediu**.

**O que faz.** Roda lint, typecheck e testes reais do repositório, aplica só correções mecânicas,
procura segredos no diff e olha o diff com a lente de produção.

**O que entrega.** Um de três veredictos: `passed`, `fixed` (corrigiu algo mecânico) ou `blocked`
(o commit não sai até corrigir ou você liberar explicitamente).

**Travas.** Nunca concede permissão para escrever no GitHub — isso continua sendo o seu pedido.

## Conhecimento AGX, triagem e board

### `agx-oracle`

**Para quê.** Responder qualquer pergunta sobre a AGX: uma regra de negócio ("qual a idade máxima no
EGI?"), como uma área funciona, onde mexer para resolver um ticket (configuração da plataforma ou
código, repos e caminhos), um processo ("como abro um card", "qual o SLA de ticket") ou quem atua numa
área. Lê a `agx-docs.wiki`, o feat-map, os clones, os templates do board e os perfis.

**O que entrega.** Resposta no chat, no tom de um líder de domínio: resposta direta na primeira linha,
o detalhe no formato da pergunta (pergunta de "como faço" sai em passos), as fontes de cada afirmação e
`UNCERTAIN` onde algo não foi confirmado. Quando outra skill executa a ação, oferece essa skill numa
linha.

**Travas.** Só leitura: não implementa, não escreve card, não escreve no GitHub. Sobre pessoas, só
fatos (área e evidência), nada de senioridade.

**Vizinhas.** Quem deve pegar o ticket é [`ticket-triage`](#ticket-triage); escrever o card é
[`spec-cards`](#spec-cards).

### `feat-map-consult`

**Para quê.** Consultar o `agx-feat-map-guides`, a fonte de verdade do conhecimento da empresa (FEAT,
REPO, CONV, ADR, LESSON), antes de afirmar o que uma feature faz, quais repos ela toca, quais APIs e
eventos usa.

**Quando entra.** Sozinha, antes de triar ticket, recomendar card, revisar PR ou propor mudança sobre
código de produto AGX.

**Travas.** Só leitura. Quando não encontra, marca `UNCERTAIN` em vez de inventar.

### `ticket-triage`

**Para quê.** Decidir para quem vai um ticket (ticket → pessoa), cruzando a arqueologia do git com os
perfis em `.perfils/`.

**Quando pedir.** Colar a URL de uma issue, "quem passa esse ticket", "para quem atribuo".

**O que entrega.** A recomendação no chat, com o conflito explícito quando perfil e histórico divergem.

**Travas.** Não atribui, não comenta, não move card. Lê `.perfils/`, nunca escreve — se o perfil estiver
velho, sugere `/new-task refresh-profile <dev>`.

### `card-estimate`

**Para quê.** Estimar o prazo de um card do board em dias úteis, no formato de comentário do time
(`## PRAZO ESTIMADO`), ancorado no que cards parecidos realmente levaram — não numa soma de palpites.

**Quando pedir.** `/card-estimate <URL | owner/repo#N | N>`, "estima esse card", "quanto tempo leva",
"comentário de estimativa". Com `--comment`, o comentário também é postado no card.

**O que entrega.** O comentário pronto para colar, num bloco de código no chat: uma linha por sessão com
os dias (passos de 0,5) e o total. Embaixo, 3 a 6 linhas com os análogos e a âncora, a sessão menos certa
e o que você precisa validar. O número é a **mediana** do ciclo "saiu de Tarefa Pendente → primeira
chegada em Hml Sup (Em Hml)", para um dev dedicado — não inclui fila, pausa, reprovação depois do HML
nem homologação de parceiro.

**Travas.** Sem a flag, nenhuma ação no GitHub. `--comment` libera **um** comentário nos cards citados no
prompt daquele turno (não é herdado) — nunca atribui, muda label, status ou campo do board, edita ou
apaga comentário, nem posta uma segunda estimativa no mesmo card. Cards com 10 dias úteis ou mais saem
com a sugestão de dividir. A calibração está em `references/calibration.md` e se refaz com
`scripts/calibrate.mjs`.

### `new-task`

**Para quê.** O caminho inverso da triagem (pessoa → card): recomendar o melhor card disponível para
um dev, cruzando o perfil dele com os boards Órion #18 e Board Principal #26 (Tarefa Pendente, sem
responsável).

**Quando pedir.** `/new-task <dev>`, "próxima tarefa para fulano", `refresh-profile` / "atualizar perfil".

**O que entrega.** `.new-tasks/<data>-<login>.md` com a recomendação e, no modo de perfil,
`.perfils/<login>.md` (histórico de 365 dias na primeira vez, 30 dias nas atualizações).

**Travas.** É a única skill que escreve `.perfils/`. Nunca atribui, comenta ou muda status no GitHub.

### `daily-standup`

**Para quê.** Transformar o rascunho da daily no texto pronto para o board AGX.

**O que entrega.** Só o markdown final: data, todas as pessoas do rascunho na mesma ordem, dois bullets
cada (feito + plano), cards com o título oficial da issue — nunca um `#NNNN` inventado.

**Detalhe.** Quando você devolve o texto publicado, a skill atualiza as referências de exemplo no
**hub** (`.ai/references/`) e roda o build.

### `engagement-meeting`

**Para quê.** Formatar notas brutas da reunião de acompanhamento de engajamento Órion num relatório
pronto para o Discord.

**O que entrega.** `.docs/<data>-engajamento-orion-<slug>.md`, em pt-BR.

### `intern-project-presentation`

**Para quê.** Apoiar a **reunião de apresentação do projeto de estágio**: roteiro antes (enunciado **Projeto 1 —
Deno CRUD** × entrega no GitHub) ou texto para o gestor depois (mesmo formato da sessão Lucas/e-commerce).

**Quando pedir.**

- **Fluxo 1:** skill + URL do GitHub (só a URL) — a skill carrega o enunciado em
  `references/projeto-1-deno-crud-enunciado.md` e monta checklist RF/RNF/critérios de aceitação.
- **Fluxo 2:** skill + **anotações** da apresentação — compila **Apresentação do projeto do … (estágio)** com
  Pontos positivos, Ponto de atenção, Desenvolvimento e dificuldades, Avaliação geral.

**O que entrega.**

| Fluxo | Artefato |
|-------|----------|
| 1 | `.docs/<data>-apresentacao-projeto-<repo>-roteiro.md` (checklist ligada ao enunciado, perguntas, demo ~30 min) |
| 2 | Texto pt-BR no chat + `.docs/<data>-apresentacao-projeto-<slug>-gestor.md` |

**Travas.** Só leitura no GitHub; não comenta no repo do estagiário.

---

## Documentação e specs

### `spec-cards`

**Para quê.** Escrever um card de spec — do board AGX, pessoal (Project Vieira / templates de repo),
ou a **fila inbox** (coluna Especificação do Project Vieira).

**Como funciona.** Resolve toda decisão em aberto perguntando a você antes de escrever. Três modos:
`agx`, `personal`, `inbox` (`/spec-cards inbox`).

**O que entrega.** Um arquivo novo em `.specs/<repo>/<data>-<NN>-<slug>.md`. Nunca cola a spec no chat.
No modo **inbox**, lê a coluna **Ideia**, atualiza título/corpo/labels do issue no GitHub e move o
Status para **Especificação**.

**Vizinhas.** Proposta de implementação (as 15 seções com aprovação antes do código) é o § 2.2, em
`.issues/`, não esta skill.

### `md-to-wiki`

**Para quê.** Transformar specs e markdown em wiki ou site de documentação (MkDocs), e desenhar
diagramas Mermaid (arquitetura, sequência, estados, fluxo).

**Quando pedir.** "monta uma wiki", "publica as specs", "gera um site de docs", "desenha o diagrama".

**Detalhe.** No Cursor e no opencode a pasta se chama `skills/wikis/`.

---

## Design e marca

### `branding`

**Para quê.** Criar ou evoluir a marca de um produto a partir de uma ideia ou de um projeto existente:
naming, paleta, tipografia, voz.

**O que entrega.** `docs/BRAND.html`, um guia de marca interativo (paleta, espécimes de tipo, folha de
prova do logo, voz e uma tela de exemplo do produto), com as marcas SVG reais em `assets/logos/`.

**Dependência.** Chama [`logo`](#logo) para desenhar as marcas e lê só o `handoff.yaml` dela.

### `logo`

**Para quê.** Criar logos, marcas gráficas, favicons e wordmarks.

**O que entrega.** Pelo menos 6 marcas SVG autorais em 3 famílias de silhueta, favicon, um par de
lockups com wordmark em tipografia real (nunca letras desenhadas à mão), o `mark-proof.md` e o
`handoff.yaml` que o `branding` consome.

**Subcomandos.** `/logo strategy`, `/logo roundtable`, `/logo master`, `/logo expand`.

### `frontend-design`

**Para quê.** Polir UI local com Tailwind/shadcn, fugir da estética genérica de IA, e criar ou atualizar
`docs/DESIGN.md`. Também carrega o padrão da casa para **clicável e expansível** (hover, clique e
animação de 150 ms), **espera** (anel e texto, sempre no centro) e **erro** (inline, com texto genérico quando não há
mensagem clara), com a tabela e o CSS em `references/interaction-loading-error.md`.

**Vizinhas.** Para auditar antes de publicar, sem mexer no código, [`ui-audit`](#ui-audit).

### `ui-audit`

**Para quê.** Revisão criteriosa de UI/UX antes de considerar o produto pronto: tipografia, contraste,
espaçamento, alinhamento, componentes, responsivo, tema e consistência com o `docs/DESIGN.md`.

**Quando pedir.** "ui-audit", "auditoria de UI", "revisar a interface antes de publicar".

**O que faz.** Abre o app no Chrome em claro e escuro, em 1440 e 390 px, mede tamanho de texto, contraste,
alinhamento de controles, alvos de toque, rolagem e separação de superfícies, **olha cada tela** e lê o código
das rotas visitadas.

**O que entrega.** Um relatório novo por execução em `.reviews/<data>-<repo>-ui-audit.md`, com até 25 achados
por severidade, cada um com a tela que o prova e a causa no código. As telas ficam em `.reviews/ui-audit/`.

**Travas.** Só leitura: não corrige, não commita, não abre card. Sem tela vista, sem achado visual. Nunca lê o
`.env`: o app sobe em portas próprias, com senha de teste.

**Vizinhas.** Para corrigir o que ela achou, [`frontend-design`](#frontend-design); para virar card,
[`spec-cards`](#spec-cards).

### `spec-verify`

**Para quê.** Depois que o código "parece pronto", verificar a implementação contra a especificação com
olhar fresco: um subagent que **não** recebe o histórico do chat de implementação relê a spec e cruza
cada critério de aceite com o repositório — código, build, testes e rotas de UI — como um dev fazendo QA
exploratório.

**Quando pedir.** "spec-verify", "/spec-verify", "validar implementação contra a spec", "rodar
spec-verify no repo X", "confere se o card foi entregue".

**O que faz.** Resolve a spec canônica (`.issues/` aprovado → `.specs/` → corpo da issue GitHub que você
indicar), monta um brief mínimo (só paths, URLs e rotas) e lança um `Task` em contexto fresco. O subagent
roda os checks reais do repositório para claims de build/teste e usa o browser nas rotas da spec.

**O que entrega.** Um relatório novo por execução em `.reviews/<data>-<repo>-spec-verify.md`, com tabela
critério × status (`atendido | parcial | não verificado | não atendido`) × evidência, achados por
severidade e um veredito preliminar (`passou | passou com ressalvas | falhou`).

**Travas.** Só leitura, no produto e no GitHub: não corrige, não commita, não comenta. Sem evidência, o
critério é `não verificado` — nunca presunção. O veredito é análise para você; **não** libera commit
(isso é `git-github`, § 1.3) e **não** é o gate de qualidade (isso é [`ship-gate`](#ship-gate)).

**Vizinhas.** Para o gate antes de um commit que você pediu, [`ship-gate`](#ship-gate); para a auditoria
visual profunda, [`ui-audit`](#ui-audit); para revisar um PR remoto, [`pr-review`](#pr-review).

---

## Comunicação e perfil

### `readme`

**Para quê.** Escrever o README de um projeto, ou levar um existente, no padrão da casa (o README do
consorcio-explica, de 16/11/2026):
- logo em claro e escuro;
- selos;
- uma tela de destaque pequena;
- seções com emoji;
- galeria de telas recolhida;
- setup curto, com tabelas de comandos e de docs.

**Quando pedir.** "melhora o README", "README no padrão", "README em inglês", depois de um
`vieira front|full|common`, ou num card que atualiza READMEs.

**O que entrega.**
- `README.md` em pt-BR e `README.en.md` como espelho completo.
- As telas em `assets/screenshots/`, capturadas pelo script da skill (1440×900, só o viewport, claro e escuro, com login opcional por variável de ambiente).
- O checklist de entrega preenchido.

**Travas.** Nunca captura página inteira, que repete a tela. Só usa dados fictícios, olha cada PNG
e só cita número contado no dia. Não faz commit.

**Vizinhas.** Logo e marca são da [`logo`](#logo) e da [`branding`](#branding); a pasta `docs/` é da regra
`ai-context`.

### `linkedin-posts`

**Para quê.** Posts de LinkedIn: curso/certificado, launch, marco — ou modo **`inbox`** que varre a
coluna **Publicação** do Project Vieira (#8) e gera o máximo de drafts viáveis.

**Quando pedir.** "post pro LinkedIn", "linkedin-posts", `/linkedin-posts inbox`, "fila Publicação".

**O que entrega.** Arquivos em `.linkedin-posts/<data>-<NN>-<slug>.md` (seção `## Texto para
copiar`). No brief, o bloco também vai no chat; no inbox, o chat traz só o mapa arquivo ↔ card(s).

**Travas.** Inbox é **só leitura** no GitHub: não edita issue, não comenta, não move Status
(diferente do [`spec-cards`](#spec-cards) inbox). Draft local ≠ post publicado.

### `rafael-profile`

**Para quê.** Priorizar ("o que construir agora"), calibrar escopo e risco, ou alinhar uma decisão ao
perfil profissional do Rafael, a partir de `rafael-vieira-profile.md`.

---

## Manutenção deste catálogo

Criou, renomeou ou mudou o contrato de uma skill (o que ela entrega, uma flag, uma trava)? Atualize a
seção dela aqui no mesmo passo, junto com a Parte 4 do `CLAUDE.md`. Depois, `vieira ai build`.
