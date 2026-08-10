# Sequência — Cadastro de Relógio com Upload de Foto

```mermaid
sequenceDiagram
  actor C as "Colecionador"
  participant UI as "Next.js Frontend"
  participant BFF as "BFF / API Routes"
  participant AUTH as "NextAuth.js"
  participant API as "NestJS API"
  participant DB as "PostgreSQL"
  participant STORE as "Vercel Blob / Cloudinary"

  C->>UI: "Preenche formulário e seleciona foto"
  UI->>BFF: "POST /api/relogios (form data)"
  BFF->>AUTH: "Valida sessão JWT"
  AUTH-->>BFF: "JWT válido + claims do usuário"
  BFF->>STORE: "Upload direto da imagem"
  STORE-->>BFF: "URL pública da imagem"
  BFF->>API: "POST /relogios (payload + imageUrl) Authorization: Bearer JWT"
  API->>API: "Valida regras de negócio (nº série único, ano, status)"
  API->>DB: "INSERT Relogio + INSERT Foto"
  DB-->>API: "Registros criados"
  API-->>BFF: "201 Created + DTO do relógio"
  BFF-->>UI: "Resposta com dados do relógio"
  UI-->>C: "Exibe confirmação e galeria atualizada"
```
