# Mapa de Capacidades — Watch Collection Manager

```mermaid
graph LR
  subgraph "Gestão de Identidade"
    cap_auth["Autenticação e Autorização"]
    cap_rbac["Controle de Acesso RBAC"]
    cap_lgpd["Conformidade LGPD"]
  end

  subgraph "Gestão do Acervo"
    cap_cad["Cadastro de Relógios"]
    cap_edit["Edição e Categorização"]
    cap_status["Controle de Status"]
    cap_softdel["Exclusão Lógica"]
  end

  subgraph "Gestão de Mídia"
    cap_upload["Upload de Fotos"]
    cap_galeria["Galeria por Item"]
  end

  subgraph "Gestão Financeira"
    cap_valor["Registro de Valor de Aquisição"]
    cap_mercado["Avaliação de Mercado"]
    cap_historico["Histórico de Valorização"]
  end

  subgraph "Gestão de Manutenção"
    cap_manut["Registro de Manutenções"]
    cap_hist_manut["Histórico de Revisões"]
  end

  subgraph "Relatórios e Exportação"
    cap_export["Exportação PDF / CSV"]
    cap_inventario["Inventário da Coleção"]
  end
```

## Capacidades Críticas
| Capacidade | Prioridade | Complexidade |
|---|---|---|
| Cadastro de Relógios | Alta | Média |
| Controle de Status | Alta | Baixa |
| Upload de Fotos | Alta | Média |
| Avaliação de Mercado | Média | Média |
| Exportação PDF/CSV | Média | Baixa |
| Conformidade LGPD | Alta | Baixa |
