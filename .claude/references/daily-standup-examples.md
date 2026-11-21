# Daily examples (published board)

Output inside code fences is **pt-BR** (few-shot reference). Section titles are in English for the hub.

**Layout (mandatory since 26/06):** no blank lines within a person block (`*date*` → `**name**` → bullets). **One blank line** between people (after plano, before next `**name**`). See 26/06 canonical example.

### Example (link not bold; plan with several cards bold only)

```markdown
**gueff**

- No resto do dia ficou no card [Adição na API criação loja](https://github.com/AGX-Software/board/issues/7089)
- Hoje pretende subir os PRs do card **Adição na API criação loja**, testar o card **ChangeHistory Null** e continuar nas alterações dos PRs de tradução
```

### Example (absence + bullets)

```markdown
> Não participou da daily
**gueff**

- Fez correções no PR da [Importação de Cotas](https://github.com/AGX-Software/board/issues/6964) da BEVI. Corrigiu RCs do _Adriano_ nos **PRs de tradução**
- Hoje pretende dar continuidade à [Internacionalização Nexus](https://github.com/AGX-Software/board/issues/7120) e acompanhar revisões e testes pendentes
```

### Example (published board — 12/06)

```markdown
**adriano**

- Passou o dia tentando resolver as especificações de acesso no [Api TesseractX](https://github.com/AGX-Software/board/issues/7143), relacionadas à autenticação no módulo, e ajudou o _Nicolas_ e depois o _Cardoso_ com algumas dúvidas pontuais
- Hoje pretende seguir com a autenticação e com as demais RCs e melhorias estipuladas do **Api TesseractX**

**vieira**

- Começou o dia no card [Ajustar headers Rodobens](https://github.com/AGX-Software/board/issues/6951), fez nova análise e configuração para sucesso no card. Em seguida tratou o **Ticket** [PDF - Ajustes CET](https://github.com/AGX-Software/board/issues/7408)
- Hoje pretende seguir, junto ao _Nicolas_, no **Presentation PDF**
```

### Example (published board — 16/06)

```markdown
**adriano**

- Analisou e melhorou os testes integrados no [Api TesseractX](https://github.com/AGX-Software/board/issues/7143), atendeu as últimas solicitações do _Zarco_ e, depois, apresentou ao _Vieira_, onde surgiram mais pontos de correção. No restante do dia analisou problemas de lentidão no Tesseract
- Hoje pretende focar na [Adicionar Detran no Tesseract](https://github.com/AGX-Software/board/issues/7388)

**gueff**

- De manhã, junto ao _Nicolas_, separaram as atribuições para iniciar o card [Presentation PDF](https://github.com/AGX-Software/board/issues/7384) e, em paralelo, testou dois cards ([Adicionar CNPJ na Loja por API](https://github.com/AGX-Software/board/issues/7394) e [Atualizar CNPJ Retroativamente em Lojas](https://github.com/AGX-Software/board/issues/7395))
- Hoje pretende continuar no **Presentation PDF**
```

### Example (published board — 23/06)

```markdown
**adriano**

- Finalizou as RCs do card [Adicionar Detran no Tesseract](https://github.com/AGX-Software/board/issues/7388), implementou também alguns pontos de auditoria e, após as correções, começou a trabalhar em um kit de habilidades para o agente de IA documentar desenvolvimentos
- Hoje está fazendo testes nesse agente e pretende testar o desenvolvimento do **Adicionar Detran no Tesseract** que foi merged

**vieira**

- Começou o dia com o **Ticket** [Erro na extensão do arquivo AWS](https://github.com/AGX-Software/board/issues/7455). Depois do almoço fez uma gravação e acompanhou os testes do **Presentation PDF**
- Hoje pretende verificar o **Ticket** [Sem Saldo Devedor pra Refin](https://github.com/AGX-Software/board/issues/7460) e, caso não haja prioridades, seguir com o **SaaS**
```

### Example (published board — 24/06)

```markdown
**adriano**

- Começou o dia fazendo as wikis do [Api TesseractX](https://github.com/AGX-Software/board/issues/7143) e desenvolveu uma `SKILL.md` para IA gerar wikis. Corrigiu alguns pontos do [Adicionar Detran no Tesseract](https://github.com/AGX-Software/board/issues/7388) e, mais ao final do dia, fez uma nova _feature review_, onde surgiram mais apontamentos e explicações
- Hoje pretende seguir com as últimas solicitações do **Tesseract**

**gueff**

- Trabalhou no **Ticket** [Horário Errado Helpdesk](https://github.com/AGX-Software/board/issues/7461), fez o minor fix do [Adicionar CNPJ na Loja por API](https://github.com/AGX-Software/board/issues/7394) e, ao final do dia, começou o desenvolvimento do [Pdf na emissão de NF](https://github.com/AGX-Software/board/issues/7410)
- Hoje pretende seguir com o mesmo card

**rob**

- Trabalhou no **SaaS**, fez testes e começou a avançar na segunda parte de limitar o uso do usuário na plataforma. Ao final do dia, verificou o **Ticket** [Taxa de Adm incorreta no Consórcio](https://github.com/AGX-Software/board/issues/7457)
- Hoje está verificando um novo **Ticket** [Consórcio Lento](https://github.com/AGX-Software/board/issues/7472) e, depois, pretende voltar ao **SaaS**

**vieira**

- Começou o dia verificando o **Ticket** [Sem Saldo Devedor pra Refin](https://github.com/AGX-Software/board/issues/7460). Depois de finalizado, voltou ao **SaaS** e ficou nele o restante do dia. Em paralelo, acompanhou o _Gueff_ nas configs do `chat-web` e a _feature review_ do **Tesseract**
- Hoje pretende focar no **SaaS**, enquanto não houver outra prioridade
```

### Example (published board — 25/06)

```markdown
*25/06/2026*
**adriano**
- Começou a fazer as requisições da última _feature review_ do [Tesseract](https://github.com/AGX-Software/board/issues/7143) e finalizou as mais simples. Em paralelo, testou e melhorou a `SKILL.md` de wiki, criando wikis de tasks antigas que ficaram pendentes
- Hoje pretende continuar com as solicitações mais complexas da _feature review_ do **Tesseract**

**gueff**
- Ficou desenvolvendo o [Pdf na emissão de NF](https://github.com/AGX-Software/board/issues/7410), testou em local e abriu os PRs. Ao final do dia ficou abrindo os PRs do [Presentation PDF](https://github.com/AGX-Software/board/issues/7384) para `produção`
- Hoje pretende testar a NF em `HML`, terminar de abrir os PRs do **Presentation PDF** e aguardar nova tarefa do _Zarco_, em paralelo com os testes

**rob**
- De manhã trabalhou no **Ticket** [Simulação por parcela não simula](https://github.com/AGX-Software/board/issues/7472) da **ConeXia**, e na resolução identificou um problema de recursos em que o front enviava o array inteiro de ofertas sem uso no back. À tarde fez uma gravação e, ao final do dia, revisou o **SaaS**
- Hoje de manhã está revisando os PRs que irão subir e falou com o suporte sobre **Consórcio** com possível erro. Pretende seguir com o **SaaS**

**vieira**
- Começou o dia no **SaaS**. Depois o _Rob_ identificou um problema no front do Consórcio. Em seguida surgiram 3 tickets do PDF do consórcio ([#7469](https://github.com/AGX-Software/board/issues/7469), [#7474](https://github.com/AGX-Software/board/issues/7474) e [#7476](https://github.com/AGX-Software/board/issues/7476)). Depois fez alterações nas regras e skills do Cursor e, ao final do dia, voltou ao **SaaS** com ajustes no stepper
- Hoje pretende seguir com a revisão e subida dos PRs da **Órion** e continuar no **SaaS**
```

### Example (published board — 26/06) — canonical full team

```markdown
*26/06/2026*
**adriano**
- Terminou algumas pendências do [Tesseract](https://github.com/AGX-Software/board/issues/7143) que já tinha iniciado, mas não finalizou completamente os pontos relatados na _feature review_. À tarde começou o card [Bloqueio de usuário por inatividade](https://github.com/AGX-Software/board/issues/7426) e conversou com a _Samira_ para mais especificações
- Hoje pretende seguir com o mesmo card

**gueff**
- Começou o dia abrindo os PRs do [Presentation PDF](https://github.com/AGX-Software/board/issues/7384) para `produção`. Depois foi testar o card [Pdf na emissão de NF](https://github.com/AGX-Software/board/issues/7410) em `HML`. Em seguida foi pro card [Importação de Leads para o Seller](https://github.com/AGX-Software/board/issues/7477)
- Hoje pretende continuar com o card **Importação de Leads para o Seller** fazendo ajustes e testes. Além disso, aguardar os testes do **Presentation PDF** em `produção`

**rob**
- Realizou o deploy de alguns PRs da **Órion** ([CND Line](https://github.com/AGX-Software/board/issues/3470), **Presentation PDF** e [Props faltantes em `locations`](https://github.com/AGX-Software/board/issues/7458)). Na tarefa de **Locations** descobriu que faltaram alterações no `indiky-server` e desenvolveu elas
- Hoje pretende focar no **SaaS**, fazendo integração com o front e ajustes do fluxo

**vieira**
- Começou o dia revisando os PRs e acompanhando as subidas dos 3 cards da **Órion** que subiram ontem. Depois de tudo revisado, voltou ao **SaaS**, mas teve que parar porque surgiram várias RCs no PR do **Presentation PDF** do _Nicolas_. Em paralelo, também se preparou para a gravação que tinha no final do dia e, ao final do dia, fez a gravação
- Hoje o foco é o **SaaS**, fazendo a integração do back e front
```

### Example (published board — 29/06)

```markdown
*29/06/2026*
**adriano**
- Terminou a implementação do [Bloqueio de usuário por inatividade](https://github.com/AGX-Software/board/issues/7426). Na sexta finalizou os testes principais e hoje está finalizando os testes de borda
- Hoje pretende focar nos testes e, caso finalize a tempo, voltar ao [Tesseract](https://github.com/AGX-Software/board/issues/7143)

**gueff**
- Ficou desenvolvendo o card [Importação de Leads para o Seller](https://github.com/AGX-Software/board/issues/7477) a maior parte do dia, até que houve uma reprova do [Presentation PDF](https://github.com/AGX-Software/board/issues/7384). Com ajuda do _Vieira_, fez a correção necessária para resolver a reprova
- Hoje pretende acompanhar os testes do suporte nos seus cards e continuar o card [Limitar visualização de propostas no Master adicional](https://github.com/AGX-Software/board/issues/7427) com base no tipo de link

**rob**
- De manhã trabalhou em um **Ticket** [ConeXia](https://github.com/AGX-Software/board/issues/7482), onde havia um comportamento que, de acordo com eles, estava incorreto, porém, analisando melhor, era o comportamento esperado. Depois voltou ao **SaaS** e avançou bastante no back, junto com a integração do front
- Hoje pretende fazer os ajustes finos do [SaaS](https://github.com/AGX-Software/board/issues/7417) e, depois, focar na criação dos domínios do master

**vieira**
- Começou o dia fazendo uma correção no **SaaS** que o _Rob_ percebeu e seguiu a maior parte do dia no desenvolvimento do **SaaS**. No meio do tempo surgiram alguns tickets e outras correções
- Hoje a prioridade segue no **SaaS**
```

### Example (published board — 30/06)

```markdown
*30/06/2026*
**adriano**
- Terminou de revisar algumas coisas na nova configuração do `master` para o [Bloqueio de usuário por inatividade](https://github.com/AGX-Software/board/issues/7426). Ao final do dia abriu os PRs e recebeu RCs do _Vieira_ no PR do front
- Hoje pretende acompanhar a revisão, fazer as RCs e subir os PRs e, quando terminar, voltar ao [Tesseract](https://github.com/AGX-Software/board/issues/7143)

**gueff**
- Trabalhou no card [Limitar visualização de propostas no Master adicional](https://github.com/AGX-Software/board/issues/7427) com base no tipo de link. Em paralelo, a _Samira_ conversou para auxílio nos testes de um card
- Hoje pretende continuar com o mesmo card, fazendo os testes finais e, quando finalizar, iniciar o card do [Agenda no FollowUp](https://github.com/AGX-Software/board/issues/7484) após o almoço

**rob**
- Continuou no desenvolvimento do **SaaS**, avançou bastante e analisou a configuração de domínios nos ajustes finais.
- De manhã corrigiu um **Ticket** da **ConeXia** na criação de propostas. Hoje pretende revisar alguns PRs e depois seguir com o [SaaS](https://github.com/AGX-Software/board/issues/7417)

**vieira**
- Recebeu a nova atribuição do **Agenda no FollowUp** do _Gueff_. Depois seguiu com o **SaaS**, onde fizeram testes e correções. Ao final do dia revisou o PR do _Adriano_.
- De manhã começou alterações na LP, identificando que a V1 do _Carlos_ estava desatualizada com a especificação atual e pretende seguir com o **SaaS**
```

### Example (published board — 02/07)

```markdown
*02/07/2026*
**adriano**
- Terminou pontos do [Tesseract](https://github.com/AGX-Software/board/issues/7143) ao longo do dia e, em paralelo, acompanhou os testes do suporte do [Bloqueio de usuário por inatividade](https://github.com/AGX-Software/board/issues/7426)
- Hoje está preparando os PRs para `produção` do card **Bloqueio de usuário por inatividade** e pretende continuar com os testes do **Tesseract**

**fernanda**
- De manhã se atualizou nos cards do board e nas notificações pelo período de férias. Depois revisou a wiki do [CRUD Status Table](https://github.com/AGX-Software/board/issues/6248) que o _Vieira_ fez e adicionou melhorias. Depois ingressou no card [Agenda no FollowUp](https://github.com/AGX-Software/board/issues/7484) junto ao _Gueff_
- Hoje pretende continuar com o mesmo card

**gueff**
- Ficou o dia inteiro na tarefa do **Agenda no FollowUp**, com vários problemas na implementação. Mais tarde foi definido que a especificação foi alterada devido à inviabilidade do desenvolvimento
- Hoje pretende continuar com o mesmo card e, após finalizar, verificar as RCs do [Importação de Leads para o Seller](https://github.com/AGX-Software/board/issues/7477) para `produção`

**rob**
- De manhã atualizou propostas de um ticket em `produção`. Em seguida voltou ao **SaaS**, realizou testes de desenvolvimento e integração e passou aos ajustes finais de código. À tarde teve que acompanhar o _Jander_ no deploy da **Crefaz**
- Hoje de manhã continuou ajudando o _Jander_. Pretende desenvolver o novo card [Cartão PINE](https://github.com/AGX-Software/board/issues/7497), quando finalizado, voltar ao **SaaS**

**vieira**
- Começou o dia verificando a exportação de relatórios que ocorrem mensalmente. Depois seguiu com o **SaaS**. Após o almoço, com os testes necessários já feitos, começou a revisar o código. No meio do caminho conversou com o _Gueff_ e a _Fernanda_ sobre o card **Agenda no FollowUp**
- Hoje pretende focar na _review_ de código do **SaaS**
```

### Example (published board — 03/07)

```markdown
*03/07/2026*
**adriano**
- Ficou refazendo as RCs do PR de `produção` do [Bloqueio de usuário por inatividade](https://github.com/AGX-Software/board/issues/7426). Depois voltou ao [Tesseract](https://github.com/AGX-Software/board/issues/7143), testou a implementação como um todo e ficou nisso até o final do dia. Também avaliou práticas de segurança do sistema
- Hoje pretende fazer mais testes no card **Bloqueio de usuário por inatividade**. Depois continuar com os testes e melhorias de segurança do **Tesseract**

**gueff**
- Continuou o desenvolvimento do [Agenda no FollowUp](https://github.com/AGX-Software/board/issues/7484) e passou o dia nesse card. À tarde subiram para `HML`, porém ao final do dia surgiu uma nova especificação do mesmo card. Ao final do dia conversou com o _André_ sobre a feature de **Reunião Gravação**. Também analisou alguns problemas de tradução, que a Samira reportou
- Hoje pretende continuar e finalizar essa especificação adicional do **Agenda no FollowUp**. Caso sobre tempo, irá verificar alguns outros cards que estão em _Teste Dev_

**rob**
- De manhã acompanhou o _Jander_ no deploy do produto da **Crefaz** para `produção`. Em paralelo trabalhou no card [Cartão PINE](https://github.com/AGX-Software/board/issues/7497) e subiu para `HML`. Também revisou o código do **SaaS** e fez algumas alterações
- Hoje pretende continuar na _review_ e melhorias do **SaaS** e, após finalizado, testar o fluxo completo novamente. Ainda irá revisar alguns pontos com o _Jander_ da **Crefaz**

**vieira**
- Começou o dia seguindo com a _review_ de código do **SaaS** e ficou nisso praticamente o dia inteiro, revisando os 2 PRs do front, fazendo correções, alterações e melhorias. Parou alguns momentos para falar com o _Gueff_ e a _Fernanda_ sobre o card **Agenda no FollowUp**. No meio do dia fez um teste rápido em um bot do Discord que havia comentado com o _Zarco_
- Hoje pretende seguir com as revisões do **SaaS** e melhorias
```

### Example (published board — 08/07)

```markdown
*08/07/2026*
**adriano**
- Revisou a documentação do relatório do [Tesseract](https://github.com/AGX-Software/board/issues/7143). Enquanto a reunião não foi iniciada, começou a análise da API para encontrar dúvidas e problemas antes de iniciar o card. Depois iniciou a reunião, onde revisaram o documento para corrigir problemas e dúvidas
- Hoje pretende seguir com os débitos do **Tesseract** e iniciar o desenvolvimento da [BEVI Produção API](https://github.com/AGX-Software/board/issues/7506)

**gueff**
- Trabalhou no card [Limitar visualização de propostas](https://github.com/AGX-Software/board/issues/7427), aplicou ajustes solicitados pelo _Rob_ e fez otimizações que encontrou. Em paralelo corrigiu pontos das traduções, testou o card [Adicionar CNPJ na Loja por API](https://github.com/AGX-Software/board/issues/7394) e respondeu dúvidas da _Samira_ sobre o [Agenda no FollowUp](https://github.com/AGX-Software/board/issues/7484)
- Hoje pretende continuar as correções do card **Limitar visualização de propostas**, já que o _Rob_ identificou mais pontos, e aguardar os testes das outras tarefas que estão com o suporte

**rob**
- Verificou um problema no `core-jobs`, onde a máquina reinicia muitas vezes por causa do watcher, e fez um **Ticket** de atualizar duas propostas diretamente no banco de dados. De manhã realizou alguns PRs e focou no **SaaS**, configurando os ambientes de homologação do core, ainda faltam alguns ajustes
- Hoje de manhã está revendo alguns PRs e pretende continuar focado na configuração do **SaaS**

**vieira**
- Finalizou a revisão do PR mais crítico do **SaaS**. Começou o dia analisando o relatório do _Adriano_ e fazendo apontamentos. Depois surgiu um **Ticket** e analisou para corrigir. Depois do almoço continuou com a revisão e melhoria do **SaaS** e, ao final do dia, participou da reunião do [Tesseract](https://github.com/AGX-Software/board/issues/7143)
- Hoje pretende seguir com a revisão e melhoria do **SaaS** no outro PR
```

### Example (published board — 13/07)

```markdown
*13/07/2026*
**adriano**
- Começou o card [BEVI Produção API](https://github.com/AGX-Software/board/issues/7506). De manhã desenvolveu uma lógica para investigar a data mais antiga recebida. Resolvido isso, analisou o tempo da consulta, que em abordagem linear poderia levar de 94 a 100 horas, e investigou a paralelização para reduzir o tempo. Chegou a um bom padrão, mas passou a tomar muito timeout
- Hoje pretende investigar os documentos adquiridos até o momento e, depois, voltar a buscar a maneira mais eficiente de extrair esses dados

**gueff**
- Começou no card [Limitar visualização de propostas](https://github.com/AGX-Software/board/issues/7427), faltando uma RC para finalizar. Em paralelo, fez correções de traduções no `indiky-server` e no `uxvision-web`
- Hoje está aguardando os testes e está livre para novas atribuições

**rob**
- Começou em dois **Tickets**: [Expiração de Status não Funcionando](https://github.com/AGX-Software/board/issues/7524), e o segundo, [NIO Reprovar proposta em status excluido](https://github.com/AGX-Software/board/issues/7515). Depois voltou ao **SaaS**, focando em entender como será a segunda parte, e conversou com o _Vieira_ para centralizar as dúvidas. Também fez testes do fluxo do **SaaS** e corrigiu alguns pontos
- Hoje pretende analisar como começar o desenvolvimento e seguir com a parte 2

**vieira**
- Começou o dia seguindo com a configuração do CI para deploy na Vercel. Depois, junto ao _Rob_, criaram a LP em `HML`. Em seguida analisaram um fluxo e anotaram novas dúvidas sobre o **SaaS**. Depois fez testes e alterações na LP e no UXvision, que foram necessárias para a abertura dos PRs. Ao final do dia seguiu com o desenvolvimento do pacote de instalação para deploy na Vercel
- Hoje pretende seguir com o CI de deploy na Vercel, aguardar a _review_ dos PRs do **SaaS** e verificar as próximas atribuições
```

### Example (published board — 20/07)

```markdown
*20/07/2026*
**adriano**
- Ficou terminando de corrigir os headers do [Tesseract](https://github.com/AGX-Software/board/issues/7143), que estavam com nota baixa. Depois conseguiu deixar rodando e testou a rotina de coleta de dados da API da **BEVI** em `HML` do card [BEVI Produção API](https://github.com/AGX-Software/board/issues/7506), tanto o backfill quanto o diário
- Hoje pretende seguir com a adição da leitura dos dados Bevi em `produção` na consulta do **Tesseract**

> Ausente nas últimas semanas devido a procedimento médico
**fernanda**
- Hoje pretende analisar e testar o [CRUD de Status Table](https://github.com/AGX-Software/board/issues/6248) e verificar suas próximas atribuições

**gueff**
- Começou o dia abrindo os PRs do [Pdf na emissão de NF](https://github.com/AGX-Software/board/issues/7410) e do [Limitar visualização de propostas](https://github.com/AGX-Software/board/issues/7427). Ao final do dia surgiu um **Ticket** [Importação de IA ConeXia](https://github.com/AGX-Software/board/issues/7566).
- Hoje está finalizando a abertura dos PRs do Ticket e, assim que finalizado, irá verificar as pendências das outras tarefas e seguir com os desenvolvimentos

**rob**
- Trabalhou no card [SDC](https://github.com/AGX-Software/board/issues/7556). Depois de finalizado voltou ao card [Carta Contemplada](https://github.com/AGX-Software/board/issues/7554). Também estava revisando os PRs de ([Atualizar produto Consórcio](https://github.com/AGX-Software/board/issues/7553)).
- Hoje de manhã fez os testes do **SDC** e passou para o suporte testar e pretende seguir com o **Carta Contemplada**

**vieira**
- Seguiu com **Atualizar produto Consórcio**, subiu os PRs para `HML`, testou o fluxo, fechou o card e começou a revisar PRs pendentes relacionados à **BEVI**. Em paralelo, fez o card [Input de valor da Simulação do Consórcio](https://github.com/AGX-Software/board/issues/7552)
- Hoje pretende seguir com o card **Carta Contemplada** e revisar alguns PRs pendentes
```

### Example (published board — 21/07) — ≤2000 chars with fernanda

```markdown
*21/07/2026*
**adriano**
- Avaliou a rotina da **BEVI** em `HML` do [BEVI Produção API](https://github.com/AGX-Software/board/issues/7506) e enriqueceu a resposta do [Tesseract](https://github.com/AGX-Software/board/issues/7143) com dados da **BEVI**. Conversou com o _Vieira_ e o _Zarco_ sobre os próximos passos do **Tesseract** em `produção`. Resolveu também um problema no fluxo de recuperação de senha
- Hoje pretende aguardar os próximos passos do **Tesseract** e verificar prioridades

**fernanda**
- De manhã se atualizou no board e recebeu o [CRUD de Status Table](https://github.com/AGX-Software/board/issues/6248) para revisar e testar. Encontrou problemas no back, reabriu os PRs e ficou nisso o resto do dia. Em paralelo revisou um PR do **SaaS**
- Hoje pretende finalizar a abertura dos PRs e verificar prioridades

**gueff**
- De manhã resolveu o **Ticket** [Importação de IA ConeXia](https://github.com/AGX-Software/board/issues/7566) e passou para o suporte. Em paralelo ajudou a _Fernanda_ no **CRUD de Status Table**. Atualizou as branches de `produção` do [Limitar visualização de propostas](https://github.com/AGX-Software/board/issues/7427)
- Hoje pretende terminar esses PRs de `produção` e seguir com [Reverter status da proposta](https://github.com/AGX-Software/board/issues/7100)

**rob**
- De manhã fez o deploy para `HML` do [SDC](https://github.com/AGX-Software/board/issues/7556), com reprova por erro de configuração. Depois fez uma gravação e voltou ao [Carta Contemplada](https://github.com/AGX-Software/board/issues/7554)
- Hoje pretende seguir com o mesmo card e abrir os PRs

**vieira**
- Revisou um PR grande do _João Carlos_. De manhã conversou com a _Fernanda_ sobre o **CRUD de Status Table**. Depois entrou no **Carta Contemplada** com o _Rob_ e finalizou o front
- Hoje de manhã está no **Ticket** [Diferença entre valores dash master x agx](https://github.com/AGX-Software/board/issues/7579). À tarde tem gravação, foco nos testes do **Carta Contemplada**
```

### Example (published board — 23/07)

```markdown
*23/07/2026*
**adriano**
- Ficou a maior parte do dia mapeando as regras do [Whodoes](https://github.com/AGX-Software/board/issues/7355). Também ajudou o suporte a entender a tarefa da [BEVI Produção API](https://github.com/AGX-Software/board/issues/7506) e algumas partes específicas do [Tesseract](https://github.com/AGX-Software/board/issues/7143) como um todo. Ao final do dia fez algumas revisões de PRs
- Hoje pretende seguir com o mapeamento das regras do **Whodoes** e, em paralelo, os desenvolvimentos pós-deploy do **Tesseract**

**fernanda**
- Finalizou o fix de ordenação e paginação dos disparos do omnichannel no [Programação de disparos](https://github.com/AGX-Software/board/issues/7583). Ao longo do dia também revisou alguns PRs. Ao final do dia pegou o fix [Slug de Campanha](https://github.com/AGX-Software/board/issues/7486) da **Rodobens**, que não permitia cadastrar com traços
- Hoje pretende seguir com o mesmo card

**gueff**
- Terminou de abrir os PRs para `main` do [Reverter status da proposta](https://github.com/AGX-Software/board/issues/7100) e ficou focado nessa tarefa, nos testes e na correção de conflitos
- Hoje pretende acompanhar as revisões e está liberado para novas atribuições

**vieira**
- Começou o dia com a Reunião dos Líderes com o _Zarco_. Depois seguiu com as revisões que estavam pendentes. No meio das revisões surgiu o **Ticket** [Propostas não exibindo no filtro por status](https://github.com/AGX-Software/board/issues/7587) do master **Sany**. Depois da correção continuou com mais algumas revisões. Depois teve a reunião geral com o _Ale_. Em seguida um dos tickets foi reprovado e analisou o motivo. Depois teve a reunião com o _Zarco_ dos líderes sobre a reorganização das equipes. No restante do dia acompanhou os testes dos cards e revisou PRs
- Hoje continuou com o restante das revisões e, sem prioridades, pretende seguir com a revisão e edição das gravações pendentes
```

### Example (published board — 29/07)

```markdown
*29/07/2026*
**adriano**
- Pegou as coleções consumidas no [Tesseract](https://github.com/AGX-Software/board/issues/7143) e adicionou via meta programação, removendo hardcoded. Ao final do dia ajudou o _Hugo_ e o _Cardoso_ e respondeu dúvida da _Samira_
- Hoje pretende seguir com [View Bevi Producao](https://github.com/AGX-Software/board/issues/7619) e retomar a especificação do [Whodoes](https://github.com/AGX-Software/board/issues/7355)

**cardoso**
- Ficou focado no [Auto-pareamento das branches de produção](https://github.com/AGX-Software/board/issues/7287), finalizou distribuidor e job diário e migrou o projeto pro `watcher-server`, com problemas na migração
- Hoje pretende implementar o sistema de notificações do Discord

**fernanda**
- Se reuniu com o _Gueff_ no inter-equipes no [Filtrar MetaProduto e Banco](https://github.com/AGX-Software/board/issues/7612), passou pro suporte e iniciou a [Análise de cards órfãos](https://github.com/AGX-Software/board/issues/7617)
- Hoje pretende continuar a **Análise de cards órfãos** e ver as próximas prioridades

**hugo**
- Suporte comentou problema no **Sub-Corp** no filtro de propostas vigentes, onde corrigiu e abriu PR. Montou queries no MongoDB para análise do Sub-Corp e revisou PR do **TesseractX**.
- Hoje pretende acompanhar as revisões dos PRs do **Sub-Corp**

**vieira**
- Criou [Analisar metaProductBankId inexistente](https://github.com/AGX-Software/board/issues/7609), migrou cards da **Fênix** pra **Órion**, explicou **Consórcio** e fez wiki de onboarding pro _Vini_, e criou **Análise de cards órfãos**.
- Hoje pretende focar no card **Analisar metaProductBankId inexistente**

**vini**
- Continua no [Envio Retroativo ONBASE](https://github.com/AGX-Software/board/issues/7337), falta menos de 1%. Diminuirá o **Auto-pareamento das branches** pelo foco na **BEVI**. Fez mini ajuste de comissão Corp e Loja pra **BEVI**
- Hoje pretende testar o fluxo da **BEVI** em paralelo com o **Auto-pareamento das branches**
```

### Example (published board — 31/07)

```markdown
*31/07/2026*
**adriano**
- Terminou [View Bevi Producao](https://github.com/AGX-Software/board/issues/7619), subiu para `produção` e adicionou a VIEW semanal. Ao apresentar o [Tesseract](https://github.com/AGX-Software/board/issues/7143) ao suporte, encontrou bug na criação de escopos e ficou nisso o restante do dia
- Hoje pretende corrigir a criação de escopos do **Tesseract** e, se sobrar tempo, retomar o [Whodoes](https://github.com/AGX-Software/board/issues/7355)

**cardoso**
- Finalizou a documentação do [Auto-pareamento das branches de produção](https://github.com/AGX-Software/board/issues/7287), adicionou o código no `agx`, adaptou o mock-server e ajudou o _Hugo_ no card de variáveis de Postback
- Hoje pretende, após a API, fazer os testes do desenvolvedor e ver próximas atribuições

**fernanda**
- De manhã fez os testes do [Botão Flutuante AGX](https://github.com/AGX-Software/board/issues/7621). Depois atualizou cards, corrigiu o card [Lembrar PWA](https://github.com/AGX-Software/board/issues/143)
- Hoje pretende seguir junto ao _Gueff_ na análise da reprova do [Filtrar MetaProduto e Banco](https://github.com/AGX-Software/board/issues/7612)

**hugo**
- Abriu o PR de [Adicionar variáveis de Postback](https://github.com/AGX-Software/board/issues/7602), recebeu RC do _Vini_ e, com ele, achou diferença entre branches de prod que geravam o erro
- Hoje pretende solicitar nova revisão do _Vini_, testar e ver próximas prioridades

**vieira**
- Seguiu com as [Customizações da TORQ](https://github.com/AGX-Software/board/issues/7620), ajudou no **Filtrar MetaProduto e Banco**, acompanhou a **View Bevi Producao**, e fechou o dia nos testes finais da **TORQ**
- Hoje pretende finalizar a **TORQ** e abrir os PRs

**vini**
- Voltou à [Customização de Comissão](https://github.com/AGX-Software/board/issues/7614) , pois a especificação havia sido interpretada de forma diferente do solicitado
- Hoje pretende focar em corrigir o problema e atualizar as branches produtivas
```

### Example (published board — 21/08)

```markdown
*21/08/2026*
**adriano**
- Terminou de testar e instruir o suporte no [Cliente recorrente](https://github.com/AGX-Software/board/issues/7708). Depois preparou o deploy do [Tesseract](https://github.com/AGX-Software/board/issues/7143) para `produção` e encontrou pendências de configuração
- Hoje pretende abrir os PRs e seguir nas preparações

**cardoso**
- De manhã terminou e integrou o [Cancelamento de assinatura](https://github.com/AGX-Software/board/issues/7710). Depois avançou nos testes com ajuda do _Vieira_
- Hoje pretende extrair o máximo dos testes para subir da melhor maneira

**fernanda**
- Pausou o [Reabrir o Initial Setup](https://github.com/AGX-Software/board/issues/7703) por um problema no AppForge e ficou um grande tempo na documentação para rodar local
- Hoje pretende continuar com essa correção

**hugo**
- De manhã ajustou a [Tela Plano e uso](https://github.com/AGX-Software/board/issues/7711) com sugestões do _Vieira_. À tarde integrou back e front e testou. Ao final do dia resolveu conflitos, abriu PRs de duas tarefas do **Postback** e subiu para `produção`
- Hoje de manhã pretende ver a reprova do card [Adição de novas variáveis](https://github.com/AGX-Software/board/issues/7602)  e, com o _Cardoso_, exaurir os testes do SaaS antes de subir em `HML`

**vieira**
- Começou o dia com a _Fernanda_, auxiliando no AppForge. Depois testou o [E-mail e celular sem prova de posse](https://github.com/AGX-Software/board/issues/7709), com várias correções ao longo do dia. Depois do almoço fez uma gravação e tirou dúvidas do **SaaS** com _Cardoso_ e _Hugo_. Ao final concluiu o teste com sucesso do card **E-mail e celular sem prova de posse**
- Hoje pretende revisar o **E-mail e celular sem prova de posse** e possivelmente subir para `HML`

**vini**
- Seguiu no desenvolvimento da [Nova Calculadora por Administradora](https://github.com/AGX-Software/board/issues/7658)
- Hoje pretende subir as calculadoras para `HML` antes do almoço e continuar no mesmo card
```

### Example (published board — 25/08)

```markdown
*25/08/2026*
**adriano**
- Resolveu configuração do [Tesseract](https://github.com/AGX-Software/board/issues/7143) em `produção` e depois testou a [Cobrança por proposta](https://github.com/AGX-Software/board/issues/7701) do **SaaS**, concluindo ao final do dia
- Hoje pretende retomar esses testes após as pendências do [Cliente recorrente](https://github.com/AGX-Software/board/issues/7708) e o **Tesseract**

**cardoso**
- De manhã revisou o [Cancelamento de assinatura](https://github.com/AGX-Software/board/issues/7710). Depois corrigiu o [Rotas Testes sem Auth](https://github.com/AGX-Software/board/issues/7739) e, à tarde, pegou o **Ticket** [Falha VLibras](https://github.com/AGX-Software/board/issues/7749)
- Hoje está livre para novas atribuições

**fernanda**
- De manhã criou a build do AppForge para a loja. Depois subiu [Migração do Script de build apk](https://github.com/AGX-Software/board/issues/7748). Ao final começou [Adicionar novo app no AppForge](https://github.com/AGX-Software/board/issues/7738)
- Hoje pretende seguir com o mesmo card

**hugo**
- Comentou no [Adição de novas variáveis](https://github.com/AGX-Software/board/issues/7602) sobre reprova antiga já resolvida pelo _Zarco_. Ao final corrigiu erro do **Postback** em `produção`
- Hoje pretende subir o fix, testar e abrir os PRs do **Postback**

**vieira**
- Começou com correções do [SaaS](https://github.com/AGX-Software/board/issues/7417), acompanhou AppForge e **Tesseract** em `produção`. Depois finalizou pedidos do suporte no **SaaS**, parado pelo DigitalOcean. Ao final liberou path e o InitialStepper
- Hoje pretende seguir com o **SaaS**

**vini**
- Subiu PR do [Cartão PINE](https://github.com/AGX-Software/board/issues/7497) e focou na [Nova Calculadora por Administradora](https://github.com/AGX-Software/board/issues/7658), com pequena reprova
- Hoje pretende seguir com o restante do desenvolvimento da parte 2 , com as múltiplas ofertas
```

### Example (published board — 26/08)

```markdown
*26/08/2026*
**adriano**
- Desenvolveu o **Ticket** [Produto SS sem liberação](https://github.com/AGX-Software/board/issues/7757). Depois avançou no [Cobrança por proposta do SaaS](https://github.com/AGX-Software/board/issues/7701).
- Começou o dia editando a wiki do [Tesseract](https://github.com/AGX-Software/board/issues/7143), pretende subir os PRs do **Produto SS sem liberação** e continuar na **Cobrança por proposta**

**cardoso**
- Revisou PRs, desenvolveu o [Rotas Testes sem Auth](https://github.com/AGX-Software/board/issues/7739) e recebeu o **Ticket** [Importação de propostas NIO](https://github.com/AGX-Software/board/issues/7758)
- Hoje pretende abrir os PRs do card de segurança, do **Ticket** e de outros cards liberados

**fernanda**
- Focou no [Adicionar novo app no AppForge](https://github.com/AGX-Software/board/issues/7738). De manhã tratou bucket S3 no Nexus e publicou testes no Google Play ao final
- Hoje pretende acompanhar testes do suporte e finalizar build e release do **AppForge** pelo Actions

**hugo**
- De manhã resolveu problema na `production`. Depois ficou no [Configuração de Postback](https://github.com/AGX-Software/board/issues/7746). Ao final resolveu o **Ticket** [Envio de postback](https://github.com/AGX-Software/board/issues/7679)
- Hoje pretende finalizar testes do **Configuração de Postback**, abrir os PRs e acompanhar o **Ticket**

**vieira**
- Seguiu no [SaaS](https://github.com/AGX-Software/board/issues/7417) e melhorou o CLI Vercel. Depois finalizou a _review_ do [E-mail e celular sem prova de posse](https://github.com/AGX-Software/board/issues/7709), abriu os PRs e ajudou o _Hugo_ no postback
- Hoje pretende verificar os problemas do suporte no **SaaS**

**vini**
- De manhã corrigiu os 4 envios pendentes do [Envio Retroativo ONBASE](https://github.com/AGX-Software/board/issues/7337). Depois voltou à [Nova Calculadora por Administradora](https://github.com/AGX-Software/board/issues/7658)
- Hoje pretende seguir com o mesmo card
```

### Example (published board — 31/08)

```markdown
*31/08/2026*
**adriano**
- Entregou as últimas tarefas ao suporte e passou as instruções finais do [Tesseract](https://github.com/AGX-Software/board/issues/7143) ao _Hugo_ e ao _Cardoso_. Depois começou a colher e manipular os dados do **Parecer**
- Hoje pretende revisar e corrigir o **Parecer**

**cardoso**
- Revisou PRs e recebeu o ajuste do [Modelo de Importação Treinar IA](https://github.com/AGX-Software/board/issues/7751) no S3. À tarde deu continuidade à [Corporação Sub](https://github.com/AGX-Software/board/issues/7475)
- Hoje pretende subir e testar o **Corporação Sub** e ver as próximas atribuições

**fernanda**
- De manhã subiu a [Atualização Android](https://github.com/AGX-Software/board/issues/7769) no **AppForge**. Depois resolveu o [Produto PicPay PJ](https://github.com/AGX-Software/board/issues/7781)
- Hoje pretende abrir o PR do fix e seguir com a [Integração com a Tenjin](https://github.com/AGX-Software/board/issues/7778)

**hugo**
- Começou finalizando o **Tesseract** com o _Adriano_ e o _Cardoso_. Depois liberou a [Configuração de Postback](https://github.com/AGX-Software/board/issues/7746) e ficou na [Consulta por CNPJ](https://github.com/AGX-Software/board/issues/7762). Ao final ficou com o _Vini_ e o _Vieira_ no [Envio de postback](https://github.com/AGX-Software/board/issues/7785)
- Hoje pretende continuar na **Consulta por CNPJ**

**vieira**
- De manhã ficou no [Reabrir o Initial Setup](https://github.com/AGX-Software/board/issues/7703). Depois verificou com o _Hugo_ as variáveis do **Postback**, abriu os PRs e, ao final, ficou com o _Vini_, o _Hugo_ e o _Pablo_ no **Envio de postback**
- Hoje pretende liberar os PRs do **Reabrir o Initial Setup** e seguir com o foco no **SaaS**

**vini**
- Ao final ficou com o _Vieira_, o _Hugo_ e o _Pablo_ no **Envio de postback**
- Hoje pretende ajustar o front da **ConeXia**, abrir o PR e analisar a atribuição incorreta de produto no Postback
```

### Example (published board — 02/09)

```markdown
*02/09/2026*
**cardoso**
- De manhã fez script para subir o CSV da **ConeXia** pro S3 e subiu o [Modelo de Importação Treinar IA](https://github.com/AGX-Software/board/issues/7751). À tarde integrou com o _Vieira_ [Tela Plano e uso](https://github.com/AGX-Software/board/issues/7711) e  [Cancelamento de assinatura](https://github.com/AGX-Software/board/issues/7710)
- Hoje pretende fazer a wiki, subir para `HML` e testar em `HML`

**fernanda**
- Após o PR que faltaram do nexus subirem, gerou versão do ZapDin com fix do [Produto PicPay PJ](https://github.com/AGX-Software/board/issues/7781), sem versão interna por testes do suporte, devido a outros testes do suporte. À tarde começou a [Integração com a Tenjin](https://github.com/AGX-Software/board/issues/7778)
- Hoje pretende continuar com a **Integração com a Tenjin** e acompanhar o [Adicionar novo app no AppForge](https://github.com/AGX-Software/board/issues/7738)

**hugo**
- Testou o [Tesseract](https://github.com/AGX-Software/board/issues/7143), corrigiu minors e, ao final, abriu o [Paginar itens de escopo na consulta](https://github.com/AGX-Software/board/issues/7804) por paginação incorreta
- Hoje pretende testar a solução desse card e abrir os PRs restantes do **Tesseract**

**vieira**
- Revisou PRs, fez a exportação mensal e criou o [Automação exportação mensal de relatórios](https://github.com/AGX-Software/board/issues/7799) a pedido do _Zarco_. Integrou com o _Cardoso_ e o _Hugo_ no **Tela Plano e uso** e **Cancelamento de assinatura**
- Hoje pretende seguir com o _Cardoso_, subir para `HML` e testar em `HML`

**vini**
- Reabriu PRs da [Gamificação](https://github.com/AGX-Software/board/issues/7445) e priorizou o [Envio Retroativo ONBASE](https://github.com/AGX-Software/board/issues/7337), corrigiu 2 documentos. Ao final, o _Zarco_ chamou com o _Gueff_ sobre a gravação do **PINE**
- Hoje pretende verificar o script de atualizar o produto incorreto do _Zarco_ e voltar a análise do **ONBASE**
```

### Example (published board — 03/09)

```markdown
*03/09/2026*
**cardoso**
- Recebeu o [Erro ao salvar postback](https://github.com/AGX-Software/board/issues/7807) do _Vieira_. Abriu PRs para `produção`, mas segurou por problemas do **Postback**. Depois fez a wiki do [Cancelamento de assinatura](https://github.com/AGX-Software/board/issues/7710), testou local e `HML` com pendências
- Hoje pretende corrigir pendências do **SaaS** e ver próximas atribuições

**fernanda**
- De manhã corrigiu reprova do [Atualização Android](https://github.com/AGX-Software/board/issues/7769) no **ZapDin** e repassou ao suporte. Seguiu **Cote Compare** e a [Integração com a Tenjin](https://github.com/AGX-Software/board/issues/7778), com dúvidas do _Zarco_
- Hoje pretende continuar com o card **Integração com a Tenjin**

**hugo**
- Resolveu conflitos do [Configuração de Postback](https://github.com/AGX-Software/board/issues/7746). Voltou ao [Tesseract](https://github.com/AGX-Software/board/issues/7143) na [Consulta por CNPJ](https://github.com/AGX-Software/board/issues/7762), corrigiu bugs e, ao final, ficou com o _Vieira_ no **Ticket** [Postback UniqueCode](https://github.com/AGX-Software/board/issues/7809)
- Hoje pretende testar e abrir PR da [Paginar itens de escopo na consulta](https://github.com/AGX-Software/board/issues/7804) e do **Consulta por CNPJ**

**vieira**
- Começou nos testes finais da [Tela Plano e uso](https://github.com/AGX-Software/board/issues/7711) e do [Cancelamento de assinatura](https://github.com/AGX-Software/board/issues/7710). Subiram PRs para `HML`, corrigiram redirect do Stripe e no final do dia ficou no **Postback UniqueCode**
- Hoje pretende verificar pendências do **Postback** e, caso não haja, seguir com o **SaaS**

**vini**
- Verificou o script de productIds do _Zarco_. Depois voltou ao [Envio Retroativo ONBASE](https://github.com/AGX-Software/board/issues/7337), mapeou e corrigiu o possível
- Hoje pretende testar a [Gamificação](https://github.com/AGX-Software/board/issues/7445) e verificar prioridades
```

### Example (published board — 09/09)

```markdown
*09/09/2026*
**cardoso**
- Refatorou o [Auto-pareamento das branches de produção](https://github.com/AGX-Software/board/issues/7287) removendo o PAT e integrando com GitHub Apps, buscou solução para API multi configurável e corrigiu um problema na [Corporação Sub](https://github.com/AGX-Software/board/issues/7475). Depois recebeu a atribuição da [Página de Operação de Monitoramento Anti-Fraude](https://github.com/AGX-Software/board/issues/7837)
- Hoje pretende seguir com o mesmo card, revisar PRs e verificar os da **Corporação Sub** para `produção`

**fernanda**
- De manhã corrigiu problema na [Integração com a Tenjin](https://github.com/AGX-Software/board/issues/7778), onde não retornava o `agx_hash`, testou em local e abriu os PRs no fim do dia
- Hoje pretende finalizar a abertura dos PRs, iniciar o [Adicionar novo app no AppForge](https://github.com/AGX-Software/board/issues/7738) e testar a **Integração com a Tenjin** após aprovação

**hugo**
- Começou nos testes do [Consulta por CNPJ](https://github.com/AGX-Software/board/issues/7762). À tarde olhou consultas do [Adicionar Detran no Tesseract](https://github.com/AGX-Software/board/issues/7388) e, com o _Vieira_, levantou solução para testar escopo em `produção`
- Hoje pretende finalizar o checklist do **Consulta por CNPJ** e verificar prioridades

**lucas**
- No primeiro dia configurou a máquina, instalou ferramentas, criou contas e iniciou o curso de MongoDB
- Hoje pretende continuar esse curso

**vieira**
- Continuou mapeando PRs para `produção` do [UX Vision SaaS](https://github.com/AGX-Software/board/issues/7417), fez _reviews_ e ajudou o novo membro da **Órion**
- Hoje pretende seguir com a abertura dos PRs para `produção` do **SaaS**

**vini**
- Focou no **Auto-pareamento das branches de produção** e iniciou o pareamento da `production-hooks`. Agora dividirá a atenção no **Monitoramento Anti-Fraude**
- Hoje pretende seguir com o **Monitoramento Anti-Fraude**, testar o claude design e fazer _reviews_
```

### Example (published board — 10/09)

```markdown
*10/09/2026*
**cardoso**
- Passou o dia na [Página de Operação de Monitoramento Anti-Fraude](https://github.com/AGX-Software/board/issues/7837) com o _Vini_. Levou tempo para entender o Jitsi, mas iniciaram o desenvolvimento. Revisou alguns PRs
- Hoje pretende continuar com o mesmo card

**fernanda**
- De manhã abriu os PRs da [Integração com a Tenjin](https://github.com/AGX-Software/board/issues/7778) e seguiu no [Novo App Conexxa](https://github.com/AGX-Software/board/issues/7827), onde finalizou o card, subiu o teste interno e ao final do dia foi aprovado. Depois voltou ao **Tenjin**, subiu para `HML` e iniciou testes, mas configurações incompletas em `HML` dificultaram
- Hoje está seguindo com os testes do **Tenjin**

**hugo**
- Começou o dia confirmando o erro de [Consulta por CNPJ](https://github.com/AGX-Software/board/issues/7762) no Detran no `core`, alinhou com o _Vieira_ e alterou a API. À tarde corrigiu TypeScript no **Tesseract**, testou o Detran local e implementou lazy-loading a pedido do _Vieira_ por resultado de 13k itens no resultado do Detran
- Hoje de manhã pretende finalizar o lazy loading, abrir os PRs restantes e verificar próximas prioridades

**lucas**
- Começou o curso de MongoDB e seguiu até a metade, reviu conceitos e praticou via terminal
- Hoje pretende terminar a trilha do MongoDB e começar Mongoose

**vieira**
- Começou o dia analisando PRs do [UX Vision SaaS](https://github.com/AGX-Software/board/issues/7417) para `produção`. Finalizou a abertura dos 15 PRs do SaaS para `produção` via prompt e, em paralelo, desenvolveu uma skill de branding para novos projetos fora do Indiky. Fez _reviews_ solicitadas ao longo do dia
- Hoje pretende revisar os PRs abertos do **SaaS** pelo restante do dia

**vini**
- Continua no **Monitoramento Anti-Fraude** com o _Cardoso_. Gravação não está ideal para testes em local, mas está avaliando como prosseguir
- Hoje pretende continuar com o mesmo card
```

### Example (published board — 15/10)

```markdown
*15/10/2026*
**cardoso**
- De manhã e parte da tarde ficou no [Inclusão de regras nos services_id](https://github.com/AGX-Software/board/issues/7914), finalizou testes e configs e abriu os PRs. Depois começou o [PDF no collapse](https://github.com/AGX-Software/board/issues/7949) e, ao final, priorizou o [Integração Tenjin - Juvo](https://github.com/AGX-Software/board/issues/7993)
- Hoje pretende continuar no **Integração Tenjin - Juvo**, depois RCs do **Credithub** e voltar ao **PDF no collapse**

**fernanda**
- Começou com ajuste no [productUrl permite HTTP](https://github.com/AGX-Software/board/issues/7718). Depois seguiu no [Altura do banner e contraste do catálogo](https://github.com/AGX-Software/board/issues/7925) e pausou para o **Integração Tenjin - Juvo**, onde ficou o restante do dia
- Hoje de manhã está testando o mesmo card e, ao finalizar, pretende voltar ao **Catálogo**

**johann**
- Terminou o segundo e o terceiro curso de MongoDB e continuou na documentação do Mongoose
- Hoje pretende olhar o restante das documentações e seguir nesses estudos

**lucas**
- De manhã seguiu nos treinamentos da AGX. À tarde recebeu o [Configuração de produto (corporação)](https://github.com/AGX-Software/board/issues/7878) e, após o _Vieira_ explicar e passar as envs, ficou o restante do dia na análise e correção
- Hoje pretende continuar no mesmo card

**vieira**
- Criou o [Ordenar seções da AC](https://github.com/AGX-Software/board/issues/7989) e revisou PRs do **SaaS**. Depois o _Barreto_ trouxe dúvidas do [Outras Ofertas](https://github.com/AGX-Software/board/issues/7965) e abriu PR de correção. Depois passou o **Integração Tenjin - Juvo** à _Fernanda_ e ao _Cardoso_. Ao final começou a reprova da [Gravação SaaS Controller](https://github.com/AGX-Software/board/issues/7861)
- Hoje de manhã deixou dúvida sobre a correção da **Gravação SaaS Controller**. Pretende acompanhar o **Outras Ofertas** e seguir na _review_ de PRs do **SaaS**
```

### Example (published board — 27/10)

```markdown
*27/10/2026*
**cardoso**
- De manhã alinhou com o _Pedro_ o [busca e ordenação aceitam campos arbitrários](https://github.com/AGX-Software/board/issues/7775), corrigiu e abriu os PRs. Depois subiu o retry de propostas em `produção`, com ajuda do _Vieira_, corrigiu cherry-pick e validou em `produção`. Ao final recebeu assignee da [ocultação de paths no SaaS](https://github.com/AGX-Software/board/issues/7773)
- Hoje pretende seguir com **busca e ordenação** e depois com a **ocultação de paths no SaaS**

**fernanda**
- Continuou no [E-mail e celular sem prova de posse](https://github.com/AGX-Software/board/issues/7709), pausou pelo [Integração Tenjin - Juvo](https://github.com/AGX-Software/board/issues/7993) porque o evento _finished_ não foi enviado, ficou o dia nesse card e revisou PRs
- Hoje está seguindo com testes locais para subir um ajuste da **Integração Tenjin - Juvo**

**johann**
- Teve dificuldade para implementar o _request-checker_ e passou o dia nesses problemas e na adição do código
- Hoje pretende continuar com a implementação dos pacotes obrigatórios

**lucas**
- Finalizou o roteiro de testes da [Motor Rodobens Consórcio](https://github.com/AGX-Software/board/issues/7942) e começou a wiki das regras de negócio do mesmo card
- Hoje pretende testar o **Motor Rodobens Consórcio** com os novos ajustes do _Vieira_ e depois começar o [JUVO: mensagem de erro não exibida](https://github.com/AGX-Software/board/issues/7987)

**vieira**
- Começou com _review_ de PRs do _Nicolas_ e comentou reprova indevida no card da _Fernanda_. Testou em `produção` o fix no `indiky-app` do _Zarco_, auxiliou _Cardoso_ e _Fernanda_. Depois validou fluxo com o _Lucas_ e corrigiu especificação **Rodobens**
- Hoje abriu PRs produtivos do [Outras Ofertas](https://github.com/AGX-Software/board/issues/7965), o _Zarco_ mergeou e testou em `produção`. Pretende seguir no **Motor Rodobens Consórcio** se não surgir outra prioridade
```

### Example (published board — 28/10)

```markdown
*28/10/2026*
**cardoso**
- Terminou a [ocultação de paths no SaaS](https://github.com/AGX-Software/board/issues/7773). Ficou no [busca e ordenação aceitam campos arbitrários](https://github.com/AGX-Software/board/issues/7775), com ajuda do _Vieira_. Ao final recebeu improvement do [Ampliação PDF](https://github.com/AGX-Software/board/issues/8038)
- Hoje pretende terminar o **Ampliação PDF** e **busca e ordenação aceitam campos arbitrários**, subir a **ocultação de paths no SaaS** em `HML` e testar

**fernanda**
- Resolveu a reprova do [Integração Tenjin - Juvo](https://github.com/AGX-Software/board/issues/7993) e subiu em `HML`. Depois seguiu no card reprovado da [Experiencia Mesa PINE](https://github.com/AGX-Software/board/issues/8008) e revisou PRs
- Hoje de manhã testou o mesmo card e passou para o suporte. Pretende terminar o [Tela de Pagamento e E-mail](https://github.com/AGX-Software/board/issues/7932)

**johann**
- Implementou o resto dos pacotes obrigatórios (_morgan_ e _is-ness_)
- Hoje pretende concluir a _review_ dos pacotes e seguir com a documentação do Postman

**lucas**
- Testou o [Editar Plataforma não altera](https://github.com/AGX-Software/board/issues/8004). Depois seguiu nos testes do [Motor Rodobens Consórcio](https://github.com/AGX-Software/board/issues/7942), com ajustes do _Vieira_, e atualizou a wiki
- Hoje pretende alinhar com o _Vieira_ como prosseguir, com os testes da **Rodobens** finalizados

**vieira**
- Abriu PRs produtivos do [Outras Ofertas](https://github.com/AGX-Software/board/issues/7965), o _Zarco_ mergeou e testou em `produção`. Seguiu no **Motor Rodobens Consórcio**, ajudou o _Lucas_ em `produção` e abriu PRs do _Mateus_, _Bruno_ e _Diego_
- Hoje segue nos testes da **Rodobens** e nas regras de negócio, se não surgir outra prioridade
```

### Example (published board — 30/10)

```markdown
*30/10/2026*
**cardoso**
- De manhã investigou reprova [Integração Tenjin - Juvo](https://github.com/AGX-Software/board/issues/7993) e explicou ao _Thiago_. À tarde com _Pedro_ no [Solicitação de bloqueio de IPS](https://github.com/AGX-Software/board/issues/8021) documentou no card. Depois corrigiu RCs do [busca e ordenação aceitam campos arbitrários](https://github.com/AGX-Software/board/issues/7775) e ao final iniciou [Motivos de análise mesa](https://github.com/AGX-Software/board/issues/8033)
- Hoje pretende seguir **Motivos de análise mesa** e subir **busca e ordenação aceitam campos arbitrários**

**fernanda**
- Abriu PRs e subiu para produção o card [Experiencia Mesa PINE](https://github.com/AGX-Software/board/issues/8008). Seguiu com o card [Redirecionamento para a tela inicial](https://github.com/AGX-Software/board/issues/8041)
- Hoje pretende verificar reprova **Experiencia Mesa PINE** e seguir com [Tela de Pagamento e E-mail](https://github.com/AGX-Software/board/issues/7932)

**johann**
- Postman, README, testes e validações. Hoje de manhã última validação e novos testes
- Hoje pretende alinhar com _Vieira_ a apresentação do projeto

**lucas**
- Reunião **BEVI** com _Vieira_ e produto. Corrigiu [JUVO: mensagem de erro não exibida](https://github.com/AGX-Software/board/issues/7987) e abriu PRs para `HML`
- Hoje pretende seguir [Improvement de precificação](https://github.com/AGX-Software/board/issues/9)

**vieira**
- Verificou cards parados, teve reunião cliente e testes `produção` [Filtros pra Notificações](https://github.com/AGX-Software/board/issues/6975). Acompanhou **Solicitação de bloqueio de IPS**, testou [Ampliação PDF](https://github.com/AGX-Software/board/issues/8038) no antifraude, _reviews_, RCs e **BEVI** no [Motor Rodobens Consórcio](https://github.com/AGX-Software/board/issues/7942).
- Hoje começou o dia no ticket cores AC **Bom Crédito** e pretende mapear regras do Consórcio e avaliar apresentação do _Johann_
```

### Example (published board — 06/11)

```markdown
*06/11/2026*
**fernanda**
- De manhã seguiu com o card [Telefone e e-mail sem cadastro no SaaS](https://github.com/AGX-Software/board/issues/7923) e à tarde abriu o PR para `main`. Depois fez o novo app [Bom Pra Crédito](https://github.com/AGX-Software/board/issues/8062) e verificou um bug do **AppForge** visto nos testes do suporte, onde vários FAQs geravam redirect incorreto
- Hoje está verificando o **Bom Pra Crédito** para corrigir as cores e a edição

**joao**
- Pendente

**johann**
- Começou investigando o card [Offload em consumptiontrackers](https://github.com/AGX-Software/board/issues/7917), entendendo o código e a especificação. Depois planejou o desenvolvimento como um todo
- Hoje pretende seguir com o desenvolvimento do planejamento

**lucas**
- Testou o fluxo do card [Improvement de precificação](https://github.com/AGX-Software/board/issues/9) como um todo. Ao longo do dia refatorou alguns pontos e corrigiu problemas
- Hoje pretende adicionar algumas rules para a IA seguir os padrões da AGX e está livre para novas prioridades

**vieira**
- Começou o dia subindo PRs e fazendo _reviews_. Depois seguiu com o card [Comunicação SaaS pro AGX](https://github.com/AGX-Software/board/issues/7771), finalizou o desenvolvimento até o almoço e deixou uma dúvida para o _Zarco_. Também criou o card [Play Console](https://github.com/AGX-Software/board/issues/8065) para uma alteração que o _Zarco_ vai precisar fazer. Depois do almoço começou o card [Servopa no Conexia](https://github.com/AGX-Software/board/issues/7958) e ficou nele o restante do dia
- Hoje começou revisando os PRs pendentes do dia anterior e pretende seguir com os últimos pontos liberados do [Motor Rodobens Consórcio](https://github.com/AGX-Software/board/issues/7942) e depois continuar com o **Servopa**
```

More examples (11/06–22/06): see history in `daily-standup-patterns.md` or AGX board.
