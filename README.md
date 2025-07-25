# br-1cat-lambda-template

Template AWS lambda para aplicações do projeto One Catalog BR

Esse repositório é um template de como iremos desenvolver as aplicações para o projeto.  
Para iniciar uma nova aplicação clique em usar template ali em cima 👆  
Fique a vontade para otimizar e melhorar esse repositório com tudo que venha facilitar a criação de uma nova aplicação lambda.  
Abaixo você encontra uma breve definição do que é cada arquivo.

## Stack

### Core

- **TypeScript**: Linguagem principal com tipagem estática
- **Node.js 22.x**: Runtime da Lambda
- **Dinamoose ORM**: ORM DynamoDB
- **AWS SDK v3**: Clientes AWS modernos e modulares
- **AWS SAM**: Framework para desenvolvimento e deploy serverless

### Testing & Quality

- **Jest**: Framework de testes
- **jest-mock-extended**: Mocking type-safe para TypeScript
- **MSW (Mock Service Worker)**: Interceptação de requisições HTTP em testes
- **aws-sdk-client-mock**: Mocking de clientes AWS SDK v3
- **@faker-js/faker**: Geração de dados de teste
- **Codecov**: Relatórios de cobertura de código
- **Datadog**: Monitoramento e observabilidade da aplicação.

## Estrutura do Projeto

A aplicação segue uma arquitetura em camadas para separação de responsabilidades, com arquivos de configuração e templates na raiz para gerenciar o ambiente e o deploy.

```

br-1cat-product-image/
├── .aws-sam/ # Diretório de build gerado pelo SAM
├── node_modules/ # Dependências do projeto
├── src/ # Código-fonte da aplicação
│ ├── database/
│ │ ├── models/ # Definições de Schema e Model do Dynamoose
│ │ └── repository/ # Lógica de acesso aos dados
│ ├── handlers/ # Pontos de entrada da Lambda para cada tipo de evento
│ ├── lib/ # Clientes para serviços externos (VTEX, Dynamoose)
│ ├── services/ # Orquestração e lógica de negócio
│ ├── types/ # Interfaces e tipos TypeScript globais
│ ├── utils/ # Funções utilitárias reutilizáveis
│ └── index.ts # Roteador principal que delega eventos da Lambda
├── .env # (Não versionado) Segredos para desenvolvimento local
├── .env.example # Exemplo de variáveis de ambiente necessárias
├── .env.local.json # Variáveis para testes com 'sam local'
├── .gitignore # Arquivos e pastas a serem ignorados pelo Git
├── Dockerfile # Receita para a imagem da aplicação
├── event-api.json # Payload de exemplo para testes de API Gateway
├── event-bridge.json # Payload de exemplo para testes de EventBridge
├── event-sqs.json # Payload de exemplo para testes de SQS
├── jest.config.js # Configuração do framework de testes Jest
├── jest-setup.ts # Arquivo de setup para os testes
├── package.json # Dependências e scripts do projeto
├── README.md # Este arquivo de documentação
├── samconfig.toml # Configurações de deploy do SAM
├── template.yaml # Arquivo principal de definição da infraestrutura (SAM)
├── tsconfig.json # Configuração do compilador TypeScript
└── tsconfig.build.json # Configuração do TypeScript específica para o build
```

## Boas Práticas

1. Testes
   Mantenha a cobertura de código acima de 80%.

Use fixtures e factories para criar dados de teste consistentes.

Mock dependências externas (como clientes de API e banco de dados) em testes unitários.

2. Commits
   Use o padrão de Commits Semânticos.

Exemplo: feat: adiciona validação de mensagem SQS ou fix: corrige parsing do body da mensagem.

3. Branches
   Feature: feature/nome-da-feature (ex: feature/sync-vtex-categories)

Release Candidate: rc/1.0.0

Release: release/1.0.0

4. Padrão de Nomenclatura de Arquivos
   Para manter a consistência e previsibilidade, o projeto adota um padrão de nomenclatura específico para arquivos, baseado em camelCase e sufixos que descrevem a responsabilidade do arquivo.

|     | Camada/Responsabilidade | Padrão de Nome               | Exemplo                       |
| :-: | ----------------------- | ---------------------------- | ----------------------------- |
|  1  | Handlers                | nomeDaAcao.handler.ts        | syncVtexCategory.handler.ts   |
|  2  | Services                | nomeDoDominio.service.ts     | vtexSync.service.ts           |
|  3  | Repositories            | nomeDaEntidade.repository.ts | catalogSnapshot.repository.ts |
|  4  | Models (Schema)         | nomeDaEntidade.model.ts      | catalogSnapshot.model.ts      |
|  5  | Clients/Libs            | nomeDoServico.client.ts      | vtex.client.ts                |
|  6  | Types/DTOs              | nomeDoObjeto.type.ts         | catalogSnapshot.type.ts       |

## Configuração do Ambiente

1. Instale as dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente:

```bash
cp .env.example .env
```

## Desenvolvimento Local

### SAM Local

1. Inicie a função com eventos SQS:

```bash
npm run local:invoke:mySQSHandler
```

2. Inicie a API local:

```bash
npm run local:start-api
```

### Testes

#### Jest Runner no VSCode

1. Instale a extensão "Jest Runner"
2. Clique no botão "Run" ao lado de cada teste
3. Use os comandos:
    - `Run` - Executa teste específico
    - `Debug` - Depura teste específico

#### Comandos de Teste

```bash
npm test              # Executa todos os testes
npm run test:watch   # Modo watch
npm run test:cov     # Relatório de cobertura
```

## CI/CD

### GitHub Actions Workflows

1. **deploy_dev.yml**
    - Deploy para ambiente de desenvolvimento
    - Trigger: push em branches `rc*` e `release`
    - Requer secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`

2. **deploy.yml**
    - Deploy para produção
    - Trigger: tags com prefixo `v*`
    - Exemplo: `v1.0.0`

3. **test.yml**
    - Executa testes unitários
    - Trigger: PRs e pushes para main

4. **coverage.yml**
    - Gera e publica relatório de cobertura para o github pages

## Comandos Principais

```bash
npm run build       # Compila TypeScript e gera Prisma Client
npm run deploy      # Deploy via SAM (guiado)
npm run lint        # Executa ESLint
```

## Environment Variables

```
DYNAMOOSE_URL= URL de conexão DynamoDB para rodar container local
SQS_QUEUE_URL= URL da fila SQS
AWS_REGION=us-east-1

APP_ENV=development/local/production

LOG_LEVEL= Nível de log (debug|info|warn|error)

BASE_URL=https=//contents.mediadecathlon.com

DD_API_KEY=
DD_ENV=development
DD_VERSION=latest

DYNAMO_CATALOG_SNAPSHOT=DB_CATALOG_SNAPSHOT
DYNAMO_VTEX_CATEGORY=VTEX_CATEGORY
DYNAMO_DB_ACCESS_KEY=
DYNAMO_DB_SECRET=

VTEX_URL=
VTEX_DATA_ENTITY=
VTEX_APP_KEY=
VTEX_APP_TOKEN=
```

## Troubleshooting

### DinamoDB + Lambda

1. **Configuração Dinamoose**
    - verifique as variáveis de ambiente para acesso ao Dynamo no ambiente AWS:

```js
import { DynamoDB } from "@aws-sdk/client-dynamodb";
import dynamoose from "dynamoose";

let ddb;

if (process.env.APP_ENV === "local") {
    ddb = new dynamoose.aws.ddb.DynamoDB({
        region: process.env.AWS_REGION,
        credentials: {
            accessKeyId: process.env.DYNAMO_DB_ACCESS_KEY,
            secretAccessKey: process.env.DYNAMO_DB_SECRET,
        },
    });
} else {
    ddb = new DynamoDB({
        region: process.env.AWS_REGION,
    });
}

dynamoose.aws.ddb.set(ddb);
```

## SAM Local

1. **Timeout Local**
    - Ajuste em template.yaml: `Timeout: 29`
    - Use `AWS_SAM_LOCAL=true`

2. **Debug**
    - Port: 5858 default
    - Use `--debug-port` para customizar

    Primeiro, compile o projeto com o SAM. Este comando usa o contêiner para garantir que o artefato de build seja compatível com o ambiente da AWS.

```bash
    sam build --use-container
```

Depois, execute um dos comandos abaixo, dependendo do gatilho que deseja testar.

### Testando a API (API Gateway)

Inicia um servidor web local que simula o API Gateway.

```bash
sam local start-api --env-vars env.local.json
```

Acesse o endpoint em http://127.0.0.1:3000/images?code=SEU_SKU.

### Testando um Evento SQS

Invoca a função diretamente com um payload SQS simulado.

```bash
sam local invoke GetProductImagesFunction --event event-sqs.json --env-vars env.local.json
```

O arquivo event-sqs.json deve conter o payload do evento.

### Testando um Evento Agendado (EventBridge)

Invoca a função com um payload de evento agendado simulado.

```bash
sam local invoke GetProductImagesFunction --event event-bridge.json --env-vars env.local.json
```

O arquivo event-bridge.json deve conter o payload do evento.

## CI/CD com GitHub Actions

O deploy para a AWS é automatizado via GitHub Actions.

### Workflow: deploy_to_ecr_dev.yml

- Gatilho: push na branch develop.

- Ações Principais:

1. **Autentica\*\*** na AWS com credenciais de leitura para o Secrets Manager.

2. **Busca**o segredo ce-itarchitecture-br/app/br-1cat-product-image-dev-env.

3. **Escreve** o conteúdo do segredo em um arquivo .env no ambiente do runner.

4. **Autentica** na AWS novamente, com credenciais de escrita para o Amazon ECR.

5. **Constrói** a imagem Docker (que inclui o .env criado no passo 3).

6. **Envia** a imagem Docker para o repositório ECR br-1cat-product-image.

### Variáveis e Segredos do GitHub

As seguintes configurações devem ser feitas em Settings > Secrets and variables > Actions para o ambiente development:

- Secrets (criptografados):
    - AWS_ACCESS_KEY_ID: Chave de acesso para push no ECR.

    - AWS_SECRET_ACCESS_KEY: Chave secreta para push no ECR.

    - AWS_SECRETS_USER: Chave de acesso para leitura no Secrets Manager.

    - AWS_SECRETS_PASSWORD: Chave secreta para leitura no Secrets Manager.

    - DATADOG_API_KEY: Chave da API do Datadog.

- Variables (texto plano):
    - DATADOG_ENV: Ambiente do Datadog (ex: development).

## Links Úteis

- [Dynamo DB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html)
- [Dynamoose](https://dynamoosejs.com/getting_started/Introduction)
- [AWS SAM CLI Docs](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-cli-command-reference.html)
- [Jest Docs](https://jestjs.io/docs/getting-started)
