# Ideação — Visão de Produto

## Ideia principal

Plataforma digital para registro e gerenciamento de coleção pessoal de relógios, permitindo ao colecionador catalogar cada peça com suas informações relevantes, como marca, modelo, referência, ano de aquisição e demais dados de interesse, centralizando o controle e o histórico da coleção em um único lugar.

## Valor para o negócio

Centralização e organização do acervo pessoal de relógios em um único sistema, eliminando o uso de planilhas ou anotações dispersas e reduzindo o tempo gasto na consulta e atualização do inventário. Espera-se ganho significativo em controle patrimonial da coleção, facilitando rastreamento de aquisições, valores estimados e histórico de cada peça, com potencial de reduzir em até 70% o esforço manual de gestão e aumentar a satisfação do colecionador com a organização do seu acervo.

## Requisitos não funcionais

O sistema deve estar disponível de forma contínua para uso pessoal, tolerando janelas de manutenção em horários de baixo acesso, com disponibilidade mínima esperada de 99% mensais. O tempo de resposta para consultas e registros da coleção deve ser inferior a 2 segundos em condições normais de uso. Por tratar dados pessoais do colecionador, como informações de itens de valor e histórico de aquisições, o sistema deve estar em conformidade com a LGPD, garantindo armazenamento seguro, acesso restrito ao titular dos dados e mecanismos para exclusão ou exportação das informações mediante solicitação. Os dados devem ser protegidos em trânsito e em repouso por meio de criptografia. O sistema deve suportar o volume de uma coleção pessoal, sem necessidade de escalonamento para múltiplos usuários simultâneos, dado o caráter individual da aplicação.

## Personas

Colecionador de relógios que deseja catalogar e consultar seus itens pessoais. Usuário administrador responsável por manter os dados do sistema atualizados. Visitante ou convidado que pode visualizar a coleção sem permissão de edição.

## Funcionalidades

- Cadastro e edição de relógios com informações detalhadas (marca, modelo, referência, ano, movimento, material, cor do mostrador, pulseira, entre outros)
- Registro de valor de aquisição, data de compra e origem do relógio
- Upload e galeria de fotos por item da coleção
- Categorização e filtragem por marca, estilo, movimento ou status (em uso, guardado, vendido)
- Visualização geral da coleção em lista ou grade
- Registro de manutenções e revisões realizadas por relógio
- Controle de valor de mercado estimado e valorização ao longo do tempo
- Exportação de relatório ou inventário da coleção

## Stakeholders

Colecionador (usuário principal e aprovador das decisões do sistema), familiares ou parceiros que compartilham interesse na coleção (informados sobre atualizações e valor do acervo), seguradores ou corretoras de seguro (informados sobre inventário e avaliação dos relógios para fins de apólice), relojoeiros e especialistas em manutenção (influenciam requisitos de registro técnico e histórico de revisões), plataformas de compra e venda de relógios usados (influenciam necessidade de exportação de dados e avaliação de mercado).

## Regras de negócio

Cada relógio cadastrado deve possuir obrigatoriamente marca, modelo e ano de aquisição. O número de série, quando informado, deve ser único na coleção, impedindo o registro duplicado do mesmo exemplar. O ano de fabricação, se preenchido, não pode ser superior ao ano corrente nem inferior a 1800, considerando o período relevante da relojoaria moderna. O ano de aquisição não pode ser futuro em relação à data atual do sistema. O status do relógio deve refletir sua situação real na coleção, admitindo valores como ativo, vendido, emprestado ou em manutenção, e um relógio marcado como vendido não pode ser editado como se ainda pertencesse à coleção ativa. O valor de avaliação ou compra, quando informado, deve ser um número positivo. Cada relógio pertence a um único colecionador, não sendo permitido o compartilhamento de itens entre contas distintas. Não é permitido excluir permanentemente um relógio que possua histórico de manutenção ou registros financeiros associados, devendo o sistema aplicar exclusão lógica nesses casos. A coleção pode conter múltiplos relógios da mesma marca e modelo, desde que sejam exemplares distintos identificados por atributos diferenciadores como número de série, cor ou referência do fabricante.

