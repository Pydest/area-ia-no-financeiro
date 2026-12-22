# Caso prático: Albarrã Distribuição Profissional, Lda.

> Empresa fictícia criada para fins de formação. Nomes, NIF, IBAN, e-mails e valores são inventados.

Durante os 30 dias vai trabalhar sempre com a mesma empresa. Em cada dia faz a tarefa primeiro com os ficheiros da Albarrã, compara com o resultado esperado e só depois repete com os dados da sua empresa.

## A empresa em 6 linhas

- Distribuidora familiar em Leiria, fundada em 2015 por dois irmãos, que são os sócios-gerentes.
- Vende produtos de higiene e limpeza profissional, produtos alimentares para hotelaria e restauração (água, conservas, vinhos, café), equipamentos (máquinas de lavar loiça, doseadores, utensílios) e serviços de manutenção.
- Clientes: 25 hotéis, restaurantes, cafetarias, cantinas, lares, clínicas e escritórios. Fornecedores: 24.
- 12 colaboradores. Faturação de cerca de 1,8 milhões de euros por ano. IVA mensal, taxas de 23 %, 13 % e 6 %.
- Duas contas bancárias: Banco Ondina (principal) e Caixa Rocio (salários, Estado, empréstimo).
- No caso, faz o papel da Sofia Teixeira, responsável administrativa e financeira. O mês em causa é **novembro de 2026**.

## Os ficheiros

| Ficheiro | O que tem | Usa-se nos dias |
|---|---|---|
| `ficha-empresa.xlsx` | Dados da empresa, plano de contas, centros de custo, aprovações, obrigações, equipa | 1, 2, 24 |
| `tarefas-mensais.xlsx` | Tarefas do departamento e horas por mês | 3, 14, 30 |
| `extrato-ondina-2026-11.csv`, `extrato-rocio-2026-11.csv` | Extratos bancários de novembro, como saem de cada banco | 4, 8 |
| `extratos-2026-11.xlsx` | Os dois extratos em Excel | 4, 8, 13 |
| `razao-bancos-2026-11.xlsx` (e os CSV `razao-*.csv`) | Razão das contas bancárias e pendentes de outubro | 8, 9 |
| `diario-2026-11.xlsx` | Todos os lançamentos de novembro antes do fecho | 4, 11 |
| `faturas-emitidas-2026-11.xlsx`, `faturas-recebidas-2026-11.xlsx` | Faturas do mês, com IVA | 5, 11 |
| `clientes-saldos-2026-11.xlsx` | Faturas de clientes em aberto e ficha de clientes | 6, 12, 13 |
| `fornecedores-saldos-2026-11.xlsx` | Faturas de fornecedores em aberto | 13 |
| `tesouraria-dez-2026.xlsx` | Saldos atuais, pagamentos e recebimentos previstos | 13 |
| `especializacao-contratos.xlsx` | Contratos e gastos recorrentes | 11 |
| `fecho-atual.md` | Como o fecho é feito hoje | 10 |
| `balancete-2026-10.xlsx`, `balancete-2026-11.xlsx` | Balancetes de outubro e novembro | 15 |
| `orcamento-real-2026.xlsx` | Orçamento e real mensal de 2026 | 16, 18, 25 |
| `notas-gestao-2026-11.md` | O que os responsáveis dizem sobre o mês | 16, 19 |
| `indicadores-2026.xlsx` | Indicadores mensais e definições | 17, 18 |
| `vendas-2026.xlsx` | Vendas e custos por cliente e por produto | 18, 26 |
| `resumo-2026-11.xlsx`, `apresentacao-2026-10.pptx` | Números de novembro e apresentação do mês anterior | 19, 20 |
| `emails-pedidos.xlsx` | Clientes em atraso, documentos em falta, e-mail atual | 6 |
| `inventario-2026-11.xlsx`, `ativos-fixos.xlsx` | Inventário e ativos fixos | 24 |
| `pressupostos-2027.xlsx` | Real 2026 e pressupostos para 2027 | 25 |
| `modelo-financeiro-2027.xlsx` | Modelo de projeção que vai rever | 27 |

## Antes de começar

- Os valores estão em euros, com vírgula decimal nos CSV e separador ponto e vírgula.
- Os ficheiros têm erros e pendentes **de propósito**, como num mês real. Encontrá-los faz parte do exercício.
- Anexe só os ficheiros que o dia pede. É mais rápido e gasta menos.
- Abra cada ficheiro só no dia indicado: os balancetes, o resumo e os indicadores de novembro já incluem os lançamentos de fecho, por isso mostram as respostas dos dias anteriores.
