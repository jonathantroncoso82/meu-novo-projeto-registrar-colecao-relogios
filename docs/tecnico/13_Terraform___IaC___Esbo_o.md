# Terraform / IaC — Esboço

> **Nota**: Vercel e Railway possuem providers Terraform oficiais/community. O esboço abaixo cobre os recursos principais.

```hcl
terraform {
  required_providers {
    vercel = {
      source  = "vercel/vercel"
      version = "~> 1.0"
    }
    railway = {
      source  = "terraform-community-providers/railway"
      version = "~> 0.3"
    }
  }
}

# --- Vercel: Projeto Next.js ---
resource "vercel_project" "frontend" {
  name      = "watch-collection-frontend"
  framework = "nextjs"

  git_repository = {
    type = "github"
    repo = "org/watch-collection"
  }
}

resource "vercel_project_environment_variable" "nextauth_secret" {
  project_id = vercel_project.frontend.id
  key        = "NEXTAUTH_SECRET"
  value      = var.nextauth_secret
  target     = ["production", "preview"]
}

resource "vercel_project_environment_variable" "api_url" {
  project_id = vercel_project.frontend.id
  key        = "NEXT_PUBLIC_API_URL"
  value      = var.nestjs_api_url
  target     = ["production"]
}

# --- Railway: Projeto NestJS ---
resource "railway_project" "api" {
  name = "watch-collection-api"
}

resource "railway_service" "nestjs" {
  project_id = railway_project.api.id
  name       = "nestjs-api"

  source = {
    repo   = "org/watch-collection"
    branch = "main"
  }
}

resource "railway_variable" "database_url" {
  project_id  = railway_project.api.id
  service_id  = railway_service.nestjs.id
  name        = "DATABASE_URL"
  value       = var.database_url
}

resource "railway_variable" "jwt_secret" {
  project_id  = railway_project.api.id
  service_id  = railway_service.nestjs.id
  name        = "JWT_SECRET"
  value       = var.jwt_secret
}

# --- Variáveis sensíveis (via TF_VAR ou Vault) ---
variable "nextauth_secret" { sensitive = true }
variable "database_url"    { sensitive = true }
variable "jwt_secret"      { sensitive = true }
variable "nestjs_api_url"  {}
```

## Estrutura de Diretórios IaC
```
infra/
  main.tf
  variables.tf
  outputs.tf
  environments/
    production.tfvars
    staging.tfvars
```
