# Escopo de Negócio — Nava Flow / Coleção Pessoal de Relógios

## Objetivo do Produto
Plataforma digital de uso individual para catalogar, gerenciar e acompanhar uma coleção pessoal de relógios, substituindo planilhas e anotações dispersas por um inventário centralizado, seguro e auditável.

---

## Principais Capacidades e Fluxos
- **Cadastro e edição de peças:** registro detalhado (marca, modelo, referência, movimento, material, mostrador, pulseira, número de série, ano de fabricação/aquisição, origem e valor de compra).
- **Gestão de status:** ciclo de vida do item — *ativo, vendido, emprestado, em manutenção* — com restrição de edição para itens vendidos.
- **Galeria de fotos:** upload e visualização de imagens por relógio.
- **Histórico de manutenções:** registro de revisões e serviços realizados por peça.
- **Controle financeiro:** valor de aquisição, avaliação de mercado e acompanhamento de valorização ao longo do tempo.
- **Consulta e filtragem:** visualização em lista ou grade, com filtros por marca, estilo, movimento e status.
- **Exportação:** geração de relatório/inventário para fins de seguro, venda ou controle pessoal.

---

## Entidades de Domínio
| Entidade | Atributos-chave |
|---|---|
| **Relógio** | marca*, modelo*, ano de aquisição*, nº de série (único), status, valor, fotos |
| **Manutenção** | data, descrição, relojoeiro, custo |
| **Avaliação financeira** | data, valor estimado |
| **Colecionador** | titular único de cada item |

---

## Regras de Negócio Evidentes
1. Marca, modelo e ano de aquisição são **obrigatórios**.
2. Número de série deve ser **único** na coleção.
3. Ano de fabricação: entre **1800 e o ano corrente**; ano de aquisição não pode ser **futuro**.
4. Relógio com status **vendido** não pode ser editado como ativo.
5. Valores financeiros devem ser **números positivos**.
6. Itens com histórico de manutenção ou registros financeiros admitem apenas **exclusão lógica**.
7. Cada relógio pertence a **um único colecionador**.
8. Conformidade com **LGPD**: acesso restrito, criptografia em trânsito e repouso, exportação e exclusão de dados sob demanda.

---

## Lacunas Identificadas
- Fluxo de **autenticação e controle de acesso** (perfis: colecionador, administrador, visitante) não detalhado.
- Regras de **compartilhamento de visualização** com convidados não especificadas.
- Critérios de cálculo de **valorização de mercado** não definidos (manual vs. integração externa).
