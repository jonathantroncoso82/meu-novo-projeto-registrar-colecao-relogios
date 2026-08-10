# BFF — Backend for Frontend

## Responsabilidades
O BFF é implementado via **Next.js API Routes** e atua como camada intermediária entre o browser e a NestJS API.

### Funções do BFF
| Função | Detalhe |
|---|---|
| Gestão de Sessão | NextAuth.js emite e valida JWT; cookie HttpOnly no browser |
| Tradução de Token | Repassa `Authorization: Bearer <jwt>` para NestJS |
| Validação Superficial | Schema Zod antes de encaminhar ao backend |
| Agregação de Respostas | Combina dados de relógio + fotos em uma única resposta |
| Upload Proxy | Gera URL assinada para upload direto ao Vercel Blob |
| Rate Limiting | Middleware simples por IP para endpoints públicos |

## Rotas BFF Principais
```
POST   /api/auth/[...nextauth]   → NextAuth handler
GET    /api/relogios             → Lista coleção
POST   /api/relogios             → Cria relógio + orquestra upload
PATCH  /api/relogios/[id]        → Edita relógio
DELETE /api/relogios/[id]        → Soft-delete
GET    /api/relogios/[id]/fotos  → Galeria
POST   /api/upload/signed-url    → URL assinada para upload direto
GET    /api/exportar             → Dispara exportação PDF/CSV
```

## Segurança
- Cookies HttpOnly + Secure + SameSite=Strict
- CSRF token em mutações
- Headers CORS restritos à origem Vercel
