# Arquitetura Cloud

## Provedores e Serviços

| Camada | Provedor | Serviço | Justificativa |
|---|---|---|---|
| Frontend + BFF | Vercel | Serverless Functions + Edge Network | Deploy automático, CDN global, integração nativa Next.js |
| API de Domínio | Railway / Render | Container gerenciado | Suporte a NestJS, health check, restart automático |
| Banco de Dados | Railway Postgres / Supabase | PostgreSQL gerenciado | Criptografia em repouso, backups automáticos, SSL |
| Armazenamento | Vercel Blob / Cloudinary | Object Storage | Upload direto do browser, CDN de imagens |
| CI/CD | GitHub Actions | Pipelines | Lint, testes, build e deploy automatizados |
| Autenticação | NextAuth.js (self-hosted) | JWT + OAuth | Sem custo adicional, controle total dos dados |

## Estratégia de Disponibilidade
- **Vercel**: SLA 99.99% com edge redundante
- **Railway/Render**: restart automático de contêiner + health check `/health`
- **PostgreSQL gerenciado**: backups diários, failover automático
- **Janelas de manutenção**: horários de baixo acesso (madrugada)

## Segurança em Camadas
1. TLS 1.2+ em todo tráfego
2. JWT com expiração curta (15 min) + refresh token
3. Criptografia em repouso no PostgreSQL gerenciado
4. Secrets via variáveis de ambiente (não versionadas)
5. CORS restrito à origem Vercel
