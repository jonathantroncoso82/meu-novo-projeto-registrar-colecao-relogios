# C4 — Nível 2: Containers

```mermaid
C4Container
  title "Watch Collection Manager — Containers"

  Person(colecionador, "Colecionador", "Usuário principal")
  Person(visitante, "Visitante", "Somente leitura")

  System_Boundary(wcm, "Watch Collection Manager") {
    Container(nextjs_ui, "Next.js Frontend", "Next.js 14 / React / TailwindCSS", "Interface do usuário com RSC e Client Components")
    Container(bff, "BFF / API Routes", "Next.js API Routes / NextAuth.js", "Intermediário: sessão, validação superficial e roteamento")
    Container(nestjs_api, "NestJS API", "NestJS / TypeScript", "Lógica de domínio, regras de negócio e persistência")
    ContainerDb(postgres, "PostgreSQL", "PostgreSQL gerenciado", "Entidades: Relogio, Foto, Manutencao, AvaliacaoMercado, Usuario")
  }

  System_Ext(storage, "Vercel Blob / Cloudinary", "Armazenamento de imagens")
  System_Ext(nextauth_ext, "NextAuth.js Provider", "OAuth / JWT")

  Rel(colecionador, nextjs_ui, "Acessa via browser HTTPS")
  Rel(visitante, nextjs_ui, "Acessa via browser HTTPS")
  Rel(nextjs_ui, bff, "Requisições internas Next.js")
  Rel(bff, nextauth_ext, "Valida e emite sessão JWT")
  Rel(bff, nestjs_api, "REST + Authorization Bearer JWT")
  Rel(nestjs_api, postgres, "Prisma ORM / SQL")
  Rel(nextjs_ui, storage, "Upload direto de imagens")
  Rel(nestjs_api, storage, "Persiste URL da imagem")
```
