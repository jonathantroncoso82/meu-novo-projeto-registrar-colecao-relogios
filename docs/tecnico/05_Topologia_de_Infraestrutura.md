# Topologia de Infraestrutura

```mermaid
graph TD
  subgraph "Internet"
    user["Usuário / Browser"]
  end

  subgraph "Vercel (Edge Network)"
    cdn["CDN / Edge Cache"]
    nextjs["Next.js 14 App (Serverless Functions)"]
    apiroutes["API Routes / BFF + NextAuth.js"]
  end

  subgraph "Railway / Render"
    nestjs["NestJS API (Container)"
    ]
    healthcheck["Health Check Endpoint"]
  end

  subgraph "Banco de Dados Gerenciado"
    postgres["PostgreSQL (Railway Postgres / Supabase)"]
  end

  subgraph "Armazenamento de Objetos"
    blob["Vercel Blob / Cloudinary"]
  end

  subgraph "CI/CD"
    gh["GitHub Actions"]
  end

  user -->|"HTTPS"| cdn
  cdn --> nextjs
  nextjs --> apiroutes
  apiroutes -->|"REST + JWT"| nestjs
  nestjs --> postgres
  nestjs --> blob
  apiroutes --> blob
  gh -->|"Deploy automático"| nextjs
  gh -->|"Deploy automático"| nestjs
  nestjs --- healthcheck
```

## Notas
- Todo tráfego via HTTPS (TLS 1.2+)
- Restart automático de contêiner no Railway/Render
- Índices no PostgreSQL: `numero_serie`, `marca`, `status`
- Sem necessidade de escalonamento horizontal dado volume individual
