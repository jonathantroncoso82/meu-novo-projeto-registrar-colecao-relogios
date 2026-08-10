# Sumário Executivo

## Visão
Plataforma digital fullstack para catalogar, gerenciar e valorar coleções pessoais de relógios, substituindo planilhas dispersas por um sistema centralizado, seguro e auditável.

## Proposta de Valor
- Redução estimada de **70%** no esforço manual de gestão
- Rastreamento de aquisições, valores e histórico de manutenção
- Inventário exportável para seguradoras e relojoeiros

## Stack Decisória
| Camada | Tecnologia |
|---|---|
| Frontend + BFF | Next.js 14 (App Router) na Vercel |
| API de Domínio | NestJS no Railway/Render |
| Banco de Dados | PostgreSQL via Prisma ORM |
| Autenticação | NextAuth.js (JWT) |
| Armazenamento de Imagens | Vercel Blob / Cloudinary |
| CI/CD | GitHub Actions |

## SLAs Alvo
- Disponibilidade: **99% mensal**
- Tempo de resposta: **< 2 s** (P95)
- Conformidade: **LGPD**

## Riscos Principais
1. Lock-in em plataformas gerenciadas (Vercel/Railway)
2. Crescimento inesperado de volume de imagens
3. Rotação de credenciais JWT sem invalidação de sessão
