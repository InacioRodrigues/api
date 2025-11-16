# BITKABIR - API de Integração de Corridas

API desenvolvida para o desafio técnico da BITKABIR. Esta solução serve como um ponto de integração entre os serviços `TX KABIR` (mobilidade) e `TUDKABIR` (motor de busca), fornecendo uma lista de corridas disponíveis em tempo real.

##  Features

- **Arquitetura Limpa (Clean Architecture):** Separação clara de responsabilidades em camadas de Domínio, Aplicação e Infraestrutura.
- **Endpoint Principal:** `GET /v1/rides/available` para consultar corridas.
- **Infraestrutura com Docker:** Ambiente totalmente containerizado com Docker e Docker Compose.
- **Banco de Dados PostgreSQL:** Persistência de dados com seeds para ambiente de desenvolvimento.
- **ORM Moderno:** Uso do Prisma para acesso seguro e tipado ao banco de dados.
- **Boas Práticas:**
  - Logging estruturado.
  - Tratamento global de erros.
  - Autenticação via Middleware JWT.
  - Interceptor para padronização de respostas.
  - Validação de dados com DTOs.
- **Documentação Interativa:** API documentada com Scalar, acessível em `/docs`.
- **Testes Unitários:** Cobertura de testes para as regras de negócio e controllers.

## Arquitetura

A solução foi construída utilizando os princípios da **Clean Architecture**, garantindo um sistema desacoplado, testável e escalável. As dependências fluem sempre em direção ao centro (Domínio), protegendo a lógica de negócio de detalhes de implementação.

- **Camada de Domínio:** Contém as entidades de negócio (`Driver`, `Vehicle`) com suas regras intrínsecas.
- **Camada de Aplicação:** Orquestra os fluxos de negócio através de Casos de Uso (`FindAvailableRidesUseCase`). Define as interfaces dos repositórios.
- **Camada de Infraestrutura:** Implementa os detalhes técnicos: Controllers (NestJS), Repositórios (Prisma), Middlewares, e comunicação com o mundo externo.

## Como Rodar o Projeto

### Pré-requisitos

- [Docker](https://www.docker.com/get-started ) e [Docker Compose](https://docs.docker.com/compose/install/ )
- [Node.js](https://nodejs.org/ ) v18+ (para desenvolvimento local)
- Um cliente de API como [Postman](https://www.postman.com/ ) ou [Insomnia](https://insomnia.rest/ )

### 1. Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd bitkabir-api
