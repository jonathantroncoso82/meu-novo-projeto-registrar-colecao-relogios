# Roadmap — Watch Collection Manager

## Fase 1 — Fundação (Semanas 1–3)
- [ ] Setup monorepo (Next.js + NestJS + Prisma)
- [ ] Schema PostgreSQL: `Usuario`, `Relogio`, `Foto`
- [ ] Autenticação NextAuth.js (Google OAuth + credenciais)
- [ ] RBAC: colecionador, admin, visitante
- [ ] CRUD básico de relógios (sem fotos)
- [ ] Pipeline CI/CD GitHub Actions (lint + testes + deploy)

## Fase 2 — Core da Coleção (Semanas 4–6)
- [ ] Upload de fotos → Vercel Blob / Cloudinary
- [ ] Galeria por relógio
- [ ] Validações de domínio (nº série único, anos, status)
- [ ] Soft delete com verificação de histórico
- [ ] Filtros e busca (marca, status, movimento)
- [ ] Visualização em lista e grade

## Fase 3 — Histórico e Financeiro (Semanas 7–9)
- [ ] Schema e CRUD: `Manutencao`
- [ ] Schema e CRUD: `AvaliacaoMercado`
- [ ] Histórico de valorização com gráfico
- [ ] Controle de valor de aquisição e mercado
- [ ] Dashboard resumo da coleção

## Fase 4 — Exportação e Conformidade (Semanas 10–11)
- [ ] Exportação PDF do inventário (NestJS + PdfKit)
- [ ] Exportação CSV
- [ ] Endpoint LGPD: exportação de dados pessoais
- [ ] Endpoint LGPD: exclusão de conta e dados
- [ ] Testes de integração E2E (Playwright)

## Fase 5 — Polimento e Go-Live (Semana 12)
- [ ] Revisão de acessibilidade (WCAG 2.1 AA)
- [ ] Monitoramento: health checks + alertas
- [ ] Documentação de API (Swagger no NestJS)
- [ ] Revisão de segurança (headers, CORS, rate limit)
- [ ] Go-live em produção
