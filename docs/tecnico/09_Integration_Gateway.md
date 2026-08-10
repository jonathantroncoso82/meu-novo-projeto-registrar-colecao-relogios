# Integration Gateway

## Visão Geral
O **BFF (Next.js API Routes)** atua como Integration Gateway para o frontend, enquanto o **NestJS** expõe um gateway interno para serviços externos.

## Fluxo de Integração

```mermaid
graph LR
  browser["Browser"]
  bff["BFF / API Routes"]
  nestjs["NestJS API"]
  storage["Vercel Blob / Cloudinary"]
  postgres["PostgreSQL"]

  browser -->|"HTTPS + Cookie JWT"| bff
  bff -->|"REST + Bearer JWT"| nestjs
  bff -->|"Upload direto"| storage
  nestjs -->|"Prisma ORM"| postgres
  nestjs -->|"Persiste URL"| storage
```

## Contratos de Integração
| Integração | Protocolo | Autenticação | SLA |
|---|---|---|---|
| Browser → BFF | HTTPS REST | Cookie JWT | < 2 s |
| BFF → NestJS | HTTPS REST | Bearer JWT | < 1 s |
| BFF → Storage | HTTPS multipart | API Key assinada | < 5 s |
| NestJS → PostgreSQL | TCP / SSL | Credencial gerenciada | < 200 ms |

## Tratamento de Falhas
- Timeout de 10 s no BFF → NestJS com retry 1x
- Circuit breaker simples no NestJS para Storage
- Fallback: URL de imagem placeholder se Storage indisponível
