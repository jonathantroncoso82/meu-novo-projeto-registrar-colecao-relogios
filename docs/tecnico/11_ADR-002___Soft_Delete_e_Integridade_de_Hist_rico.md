# ADR-002 — Exclusão Lógica (Soft Delete) para Relógios com Histórico

## Status
Aceito

## Contexto
Regra de negócio: relógio com manutenção ou registros financeiros não pode ser excluído permanentemente. Necessário preservar integridade referencial e auditoria.

## Decisão
Implementar **soft delete** via campo `deletedAt: DateTime?` na entidade `Relogio` no Prisma schema. Todas as queries de listagem filtram `deletedAt IS NULL` por padrão via Prisma middleware global.

```prisma
model Relogio {
  id         String    @id @default(cuid())
  deletedAt  DateTime?
  // demais campos...
}
```

Antes de aplicar soft delete, o NestJS verifica existência de `Manutencao` ou `AvaliacaoMercado` vinculados; se existirem, aplica soft delete; caso contrário, permite hard delete.

## Consequências Positivas
- Histórico preservado para auditoria e LGPD
- Conformidade com regra de negócio sem perda de dados
- Recuperação possível por administrador

## Consequências Negativas
- Queries precisam de filtro explícito `deletedAt IS NULL`
- Volume de dados cresce ao longo do tempo

## Alternativas Rejeitadas
- **Hard delete com cascade**: viola regra de negócio e perde histórico
- **Tabela de arquivo separada**: complexidade desnecessária para volume individual
