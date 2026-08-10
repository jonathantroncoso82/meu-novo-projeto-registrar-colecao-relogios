# Extração de Contexto — Nava Flow

## Domínio
Gestão de coleção pessoal de relógios (Watch Collection Manager).

## Atores
| Ator | Papel |
|---|---|
| Colecionador | CRUD completo da própria coleção |
| Administrador | Gestão de dados de suporte |
| Visitante/Convidado | Somente leitura |

## Entidades Centrais
- **Relogio** — marca, modelo, referência, ano fab/aquisição, movimento, material, cor, pulseira, status, nº série, valores, origem, soft-delete
- **Foto** — galeria vinculada ao relógio
- **Manutencao** — histórico de revisões por relógio
- **AvaliacaoMercado** — histórico de valorização
- **Usuario** — colecionador, admin, visitante

## Restrições Identificadas
- Nº de série único por coleção
- Ano fabricação: 1800 ≤ ano ≤ ano atual
- Ano aquisição ≤ data atual
- Relógio vendido: somente leitura
- Soft-delete obrigatório se houver manutenção ou registros financeiros
- Valor sempre positivo

## Integrações Externas
- Vercel Blob / Cloudinary (upload de imagens)
- NextAuth.js / Auth.js (autenticação)
- Exportação PDF/CSV sob demanda

## Conformidade
- LGPD: acesso restrito ao titular, endpoint de exportação/exclusão, HTTPS obrigatório, criptografia em repouso.
