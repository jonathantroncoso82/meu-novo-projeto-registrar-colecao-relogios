# ADR-001 — Separação BFF (Next.js) + API de Domínio (NestJS)

## Status
Aceito

## Contexto
O sistema precisa de autenticação gerenciada no frontend (NextAuth.js), mas a lógica de domínio deve ser testável de forma independente e potencialmente reutilizável por outros clientes.

## Decisão
Adotar arquitetura com **dois servidores distintos**:
1. **Next.js (Vercel)** — UI + BFF via API Routes + NextAuth.js
2. **NestJS (Railway/Render)** — API RESTful de domínio puro

Comunicação via HTTPS com `Authorization: Bearer JWT`.

## Consequências Positivas
- Backend testável isoladamente (Jest + Supertest)
- Frontend evolui sem afetar regras de negócio
- NestJS pode ser consumido por app mobile futuramente
- Separação clara de responsabilidades

## Consequências Negativas
- Latência adicional de um hop de rede BFF → API
- Dois pipelines de deploy e monitoramento
- Complexidade de CORS e propagação de JWT

## Alternativas Rejeitadas
- **Monolito Next.js com Server Actions direto ao banco**: acoplamento alto, dificulta testes de domínio
- **GraphQL Gateway**: complexidade desnecessária para volume individual
