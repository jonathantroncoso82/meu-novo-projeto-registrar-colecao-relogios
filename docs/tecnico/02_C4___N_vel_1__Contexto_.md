# C4 — Nível 1: Contexto

```mermaid
C4Context
  title "Watch Collection Manager — Contexto do Sistema"

  Person(colecionador, "Colecionador", "Usuário principal: cadastra e consulta relógios")
  Person(visitante, "Visitante", "Acesso somente leitura à coleção")
  Person(admin, "Administrador", "Gerencia dados de suporte")

  System(wcm, "Watch Collection Manager", "Plataforma para registro e gestão de coleção pessoal de relógios")

  System_Ext(nextauth, "NextAuth.js / Auth.js", "Provedor de autenticação e sessão JWT")
  System_Ext(storage, "Vercel Blob / Cloudinary", "Armazenamento de imagens dos relógios")
  System_Ext(email, "Provedor de E-mail", "Notificações e recuperação de senha")

  Rel(colecionador, wcm, "Cadastra, edita e consulta relógios")
  Rel(visitante, wcm, "Visualiza coleção")
  Rel(admin, wcm, "Administra dados de suporte")
  Rel(wcm, nextauth, "Autentica usuários via OAuth/JWT")
  Rel(wcm, storage, "Envia e recupera fotos dos relógios")
  Rel(wcm, email, "Envia notificações")
```
