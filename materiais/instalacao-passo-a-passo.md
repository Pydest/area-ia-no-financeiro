# Instalação — 3 minutos por projeto, uma vez só

Cada pasta vira um **Projeto** dentro do Claude. Você faz isso uma vez e nunca mais.

> **Antes de começar, o que isso não é:** não existe ficheiro de importação de projeto no Claude. Vai criar o projeto e colar o conteúdo. São uns 3 minutos por projeto. Depois disso, o uso é só arrastar ficheiro para dentro.

**Não precisa instalar os sete de uma vez.** Comece pela reconciliação, use, e instale os outros conforme precisar.

---

## Passo 1 — Criar o projeto

1. Entre no Claude
2. Na barra lateral, clique em **Projetos**
3. Clique em **Criar projeto**
4. Dê o nome do projeto

Nomes sugeridos, para os sete ficarem organizados na lista:

| Pasta | Nome do projeto |
|---|---|
| `00-analista-financeiro` | Analista Financeiro |
| `01-reconciliacao-bancaria` | Reconciliação Bancária |
| `02-fecho-mensal` | Fecho Mensal |
| `03-fluxo-de-caixa` | Fluxo de Caixa e Projeção |
| `04-dr-orcamentado-real` | DR e Orçamentado vs. Real |
| `05-dashboard-gestao` | Dashboard de Gestão |
| `06-relatorio-administracao` | Relatório para Administração |

---

## Passo 2 — Colar as instruções

1. Dentro do projeto, procure **Instruções** (ou *Set project instructions*)
2. Abra o ficheiro `INSTRUCOES-DO-PROJETO.txt` da pasta
3. Copie **todo** o conteúdo e cole ali
4. Guarde

É este texto que transforma o Claude no analista. Sem ele, o projeto é uma conversa comum.

---

## Passo 3 — Subir o conhecimento

1. No mesmo projeto, procure a área de **Conhecimento** (ou *Add content* / *Project knowledge*)
2. Suba **todos** os ficheiros da pasta `conhecimento/`
3. Pronto

Esses ficheiros são a referência que o Claude consulta em caso duvidoso: tolerâncias, categorias, o que fazer quando algo não bate.

---

## Passo 4 — Testar com o exemplo

1. Abra uma conversa nova **dentro do projeto**
2. Anexe os ficheiros da pasta `exemplo/`
3. Não escreva pedido nenhum. Só mande.

O projeto já sabe o que fazer. Se você escrever instrução por cima, atrapalha.

Confira se a saída veio no formato descrito. Se veio, está instalado.

---

## Passo 5 — Usar com os seus dados

Mesma coisa: conversa nova dentro do projeto, anexa o seu extrato, manda.

Use **uma conversa por mês**. Não misture períodos na mesma conversa, o Claude começa a confundir os dados.

---

## A folha de cálculo

Quatro dos sete projetos vêm com folha de cálculo: reconciliação, fecho, fluxo de caixa e DR. É onde você cola o resultado. As colunas já estão no formato que o projeto devolve, e as fórmulas de diferença, variação, prova de saldos e análise vertical calculam sozinhas.

Os campos em **laranja** são os que você preenche. O resto é fórmula.

Os outros dois não têm folha de cálculo de propósito: o **Dashboard** entrega um artefacto visual pronto e o **Relatório para Administração** entrega texto de uma página. Nos dois, a saída já é o produto final.

---

## Problemas comuns

**O Claude pediu uma coluna que não existe no meu extrato.**
Normal. Bancos exportam diferente. Diga qual coluna você tem no lugar e ele adapta.

**A saída veio resumida, sem todas as linhas.**
Peça: "devolva todas as linhas, sem resumir". As instruções já pedem isso, mas em base muito grande ele às vezes corta. Se for muito grande, divida por quinzena.

**A conta não fechou.**
Isso é o projeto funcionando, não falhando. Ele mostra a diferença e aponta os lançamentos mais prováveis. Confira esses primeiro.

**Meu plano de contas é diferente.**
Suba o seu plano de contas como ficheiro de conhecimento adicional. O projeto passa a usar o seu.

**Posso usar no Claude gratuito?**
Pode. O limite de uso é menor, então em mês grande você talvez precise dividir em duas conversas.
