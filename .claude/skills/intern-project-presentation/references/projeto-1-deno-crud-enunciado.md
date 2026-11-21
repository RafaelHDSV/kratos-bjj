# **Projeto DENO**

### **Objetivo**

Desenvolver uma aplicação **CRUD genérica** em Deno para gerenciamento de entidades (pode ser escolhida qualquer entidade criativa, como *Usuários, Produtos, Tarefas, Planetas,* etc.).

---

## **Requisitos Funcionais**

1. **Conexão com Banco de Dados**

   * A aplicação deve estar conectada a uma instância **MongoDB**.

   * Configuração de conexão parametrizável via variáveis de ambiente (.env).

2. **CRUD Completo**

   * Implementar operações de **Create, Read, Update e Delete** para a entidade escolhida.

   * Garantir validações adequadas em cada operação.

3. **Autenticação e Autorização**

   * A API deve consumir a si mesma utilizando algum tipo de autenticação.

   * Implementar **JWT (JSON Web Token)** para autorização.

   * Usar **Bearer Token** como requisito mínimo nos headers de requisições.

   * **O token JWT deve ser configurado no Postman de forma reutilizável** para facilitar testes subsequentes sem precisar reautenticar manualmente a cada requisição.

4. **Transações / Sessões**

   * Implementar pelo menos **uma operação atômica** usando *session/transaction* no MongoDB.

   * Exemplo: criar uma entidade que obrigatoriamente gera outra dependência em paralelo.

5. **Testes Automatizados**

   * Utilizar `Deno.test` para cobrir todos os **controllers** (endpoints).

   * Testes devem contemplar:

     * Respostas **positivas** (sucesso).

     * Respostas **negativas** (falhas de validação, autenticação, autorização, etc.).

   * Seguir os padrões definidos na [documentação de testes da AGX](https://github.com/AGX-Software/deno-back-end-v3/wiki/3-%E2%80%90-%F0%9F%93%90-Padr%C3%B5es#teste).

---

## **Requisitos Não Funcionais**

1. **Pacotes Obrigatórios**

   * [responser](https://www.npmjs.com/package/responser) → padronização de respostas.

   * [request-check](https://www.npmjs.com/package/request-check) → validação de payloads.

   * [morgan](https://www.npmjs.com/package/morgan) → log das requisições.

   * [isness](https://jsr.io/@zarco/isness) → comparação de valores.

   * [throwlhos](https://www.npmjs.com/package/throwlhos) → lançamento de erros no padrão *responser*.

2. **Documentação e Boas Práticas**

   * Utilizar padrões de código definidos pela AGX.

   * Disponibilizar documentação mínima da API com:

     * README contendo instruções de execução.

     * Listagem de endpoints e exemplos de uso.

     * Instruções para rodar os testes.

   * **A documentação da API deve ser publicada** (ex: Postman Docs, Swagger ou outro formato público).

   * Código versionado em **GitHub (repositório pessoal)**.

3. **Logs e Erros**

   * Todas as requisições devem ser logadas via *morgan*.

   * Os erros devem seguir o padrão definido pelo *responser* e *throwlhos*.

---

## **Critérios de Aceitação**

* CRUD funcional para a entidade escolhida.

* Autenticação JWT implementada corretamente (incluindo refresh token opcional).

* Pelo menos 1 endpoint protegido que exige autenticação.

* Pelo menos 1 operação atômica usando transação no MongoDB.

* Testes cobrindo **100% dos endpoints** (positivos e negativos).

* Uso comprovado de todos os pacotes obrigatórios.

* Token JWT reutilizável configurado no Postman.

* Documentação da API publicada.

* Documentação mínima no repositório (README com setup, endpoints e exemplos).

---

## **Recursos de Apoio**

* [Wiki do Deno Back-end v3](https://github.com/AGX-Software/deno-back-end-v3/wiki)

* [AGX Nexus](https://github.com/AGX-Software/nexus)

* [Documentação Back-end AGX](https://github.com/AGX-Software/back-end)

---

## **Entrega Final**

* Repositório pessoal no GitHub com o código completo.

* README.md com:

  * Passo a passo de instalação e execução.

  * Endpoints e exemplos de requisição/resposta.

  * Instruções para rodar os testes.

* Documentação da API publicada (Publicar a documentação com exemplos).  
    
* Apresentação de 30 minutos da API sendo consumida e do código para um líder de equipe ou administrador.
