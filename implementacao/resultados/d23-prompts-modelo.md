# Biblioteca de prompts-modelo da Albarrã

Caso Albarrã Distribuição Profissional, Lda. (empresa fictícia). Cada modelo foi testado num dia do plano com os ficheiros de novembro de 2026. Troque só o que está entre chavetas.

**Variáveis comuns**

| Variável | Exemplo | Onde se tira |
|---|---|---|
| {MÊS} | novembro de 2026 | mês em fecho |
| {AAAA-MM} | 2026-11 | nome dos ficheiros |
| {DATA_FIM} | 30/11/2026 | último dia do mês |
| {MÊS_SEGUINTE} | dezembro de 2026 | mês depois do fecho |
| {LIMIAR_DESVIO} | 1.000 € ou 10 % | regra da gerência |
| {SALDO_MÍNIMO} | 40.000 € | política de tesouraria |
| {PENDENTES_ANTERIORES} | cheque 0004561, 3.951,99 € | nota de reconciliação do mês anterior |

Regras que valem para todos (já estão nas instruções do projeto, por isso não se repetem em cada modelo): não inventar números; IVA sempre separado da base; valores em formato português; marcar «a validar» o que tiver confiança média ou baixa.

---

## M01 · Reconciliação bancária (usa a skill do dia 22)
Anexos: `extrato-ondina-{AAAA-MM}.csv`, `extrato-rocio-{AAAA-MM}.csv`, `razao-ondina-{AAAA-MM}.csv`, `razao-rocio-{AAAA-MM}.csv`
```
Reconcilia os dois bancos de {MÊS}. Pendentes da reconciliação anterior: {PENDENTES_ANTERIORES}. Entrega o mapa, os lançamentos de regularização e a nota.
```

## M02 · Classificar o extrato
Anexos: extratos do mês, `ficha-empresa.xlsx` (plano de contas)
```
Classifica todos os movimentos dos extratos de {MÊS} numa conta do plano de contas em anexo. Colunas: data, descrição, valor, conta, confiança (alta, média, baixa) e motivo. Põe primeiro os de confiança baixa. Folha .xlsx.
```

## M03 · E-mails de cobrança
Anexos: `emails-pedidos.xlsx` (folha Cobranças), antiguidade do mês
```
Escreve um e-mail de cobrança por cliente com faturas vencidas em {DATA_FIM}: número das faturas, valor, prazo de pagamento até {DATA_LIMITE}. Tom: {TOM_POR_CLIENTE} (lembrete simples, 2.º aviso com suspensão, ou litígio sem cobrar). Máximo 8 linhas cada.
```

## M04 · Pedidos de documentos em falta
Anexo: `emails-pedidos.xlsx` (folha Documentos em falta)
```
Escreve os pedidos de documentos em falta para o fecho de {MÊS}: um e-mail por destinatário, a dizer o documento, para que serve e a data limite {DATA_LIMITE}. Junta no mesmo e-mail os pedidos ao mesmo destinatário.
```

## M05 · Antiguidade de saldos e plano de cobranças
Anexo: `clientes-saldos-{AAAA-MM}.xlsx`
```
Faz a antiguidade de saldos a {DATA_FIM} (a vencer, 0-30, 31-60, 61-90, mais de 90 dias) por cliente e o top 10 de prioridades de cobrança, ponderando valor, antiguidade e histórico. O total tem de bater com o saldo de 2111.
```

## M06 · Acréscimos e diferimentos
Anexos: `especializacao-contratos.xlsx`, diário do mês
```
Lista os acréscimos e diferimentos de {MÊS} com o cálculo, o lançamento (débito, crédito, valor) e se precisa de confirmação. Marca o que não deve ser lançado e porquê.
```

## M07 · Previsão de tesouraria
Anexos: `tesouraria-{MÊS_SEGUINTE_AAAA-MM}.xlsx`, saldos de clientes e fornecedores
```
Faz a previsão de tesouraria das próximas 4 semanas a partir de {DATA_FIM}, por semana. Deixa fora as cobranças incertas e diz em que semana o saldo fica abaixo de {SALDO_MÍNIMO}, com 3 ações para o evitar.
```

## M08 · Orçamento vs real
Anexos: `orcamento-real-{AAAA}.xlsx`, `notas-gestao-{AAAA-MM}.md`
```
Compara o orçamento com o real de {MÊS}. Desvios com sinal pelo efeito no resultado. Explica só os desvios acima de {LIMIAR_DESVIO}, com a causa das notas de gestão; o que não tiver causa fica como pergunta ao responsável.
```

## M09 · Indicadores com comentário
Anexo: `indicadores-{AAAA}.xlsx`
```
Atualiza os indicadores com {MÊS} e os 2 meses anteriores. Semáforo verde, amarelo ou vermelho e um comentário de uma linha por indicador. Usa as fórmulas da folha Definições.
```

## M10 · Relatório de uma página para a gerência
Anexos: saídas de M01, M05, M07, M08 e M09
```
Escreve o relatório de {MÊS} para a gerência numa página: 3 mensagens com números, os riscos com a ação de cada um e as decisões a pedir. Conclusão primeiro.
```

---

**Como guardar e usar**

1. Guarde este ficheiro no conhecimento do projeto do departamento.
2. No chat do projeto basta escrever: «Usa o M08 para dezembro de 2026, limiar 1.000 €», e anexar os ficheiros.
3. Quando um modelo precisar de correção 2 meses seguidos, altere-o aqui e não no chat.
