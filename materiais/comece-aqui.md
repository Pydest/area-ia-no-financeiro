# Comece aqui

São nove projetos prontos para instalar no Claude: sete rotinas do financeiro, cada uma no módulo dela, e dois bónus, a Régua de Cobrança e a Virada de Ano, que chegam nos Bónus 2 e 3.

Não é curso. Não é lista de prompt. São **projetos configurados**: você instala uma vez e, daí em diante, joga os ficheiros dentro e recebe o trabalho pronto. O Claude já sabe as regras, as tolerâncias e o formato de saída. Você não escreve prompt.

## O que tem aqui

| Pasta | O que entra | O que sai |
|---|---|---|
| `00-analista-financeiro` | qualquer pergunta do financeiro | a conta feita, as premissas e a decisão. É o projeto para tudo que não é rotina fechada |
| `01-reconciliacao-bancaria` | extrato + controlo interno | reconciliados, as duas listas de pendência, prova dos saldos |
| `02-fecho-mensal` | os dados do mês | checklist de 15 etapas, DR, fluxo semanal, despesas por categoria, pontos de atenção |
| `03-fluxo-de-caixa` | extrato ou contas a pagar e receber | fluxo semanal, entradas e saídas por natureza, projeção de 3 meses, semanas de aperto |
| `04-dr-orcamentado-real` | lançamentos do período + orçamento | DR de gestão com análise vertical, orçamentado vs. real, as 5 variações que importam |
| `05-dashboard-gestao` | qualquer base do mês | artefacto visual em ecrã cheia, pronto para apresentar ou fotografar |
| `06-relatorio-administracao` | as saídas dos projetos acima | relatório de uma página com a frase do mês, pontos de atenção e decisões pendentes |

### Bónus

| Pasta | O que entra | O que sai |
|---|---|---|
| `B1-regua-de-cobranca` | lista de contas a receber | aging, fila de cobrança por prioridade e a mensagem já escrita para cada cliente |
| `B2-virada-de-ano` | folha ou fechos do ano | calendário da virada, subsídios de férias e de Natal por funcionário, férias por gozar, provisões faltantes e orçamento do ano seguinte |

## Ordem de instalação

**1.** Veja a secção **Instalação**, mais adiante neste guia. São uns 3 minutos por projeto, uma vez só na vida.

**2.** Instale primeiro a **Reconciliação**. É a mais simples e a que dá resultado no primeiro uso.

**3.** Teste com os dados da pasta `exemplo/`. Não use os seus dados reais no primeiro teste: o objetivo é você ver o formato da saída antes de confiar nele.

**4.** Depois que funcionar com o exemplo, rode com o seu mês de verdade.

**5.** Instale os outros na ordem que fizer sentido para a sua rotina. A sequência natural do mês é 01 → 02 → 03 → 04 → 05 → 06, mas cada um funciona sozinho.

## Como eles se encaixam

```
Extrato do banco
      ↓
01 Reconciliação  →  fecha o que bate, separa o que não bate
      ↓
02 Fecho   →  transforma em DR, fluxo e checklist
      ↓
03 Fluxo        →  projeta os 3 meses seguintes
04 DR x Orçado →  compara com o que estava planejado
      ↓
05 Dashboard    →  vira imagem para olhar
06 Administração    →  vira uma página para decidir

00 Analista     →  fora da esteira. É onde você pergunta
                   qualquer outra coisa do financeiro
```

Os seis numerados de 01 a 06 são **rotinas fechadas**: entra dado, sai sempre o mesmo formato.

O `00-analista-financeiro` é diferente. Ele é o generalista, para tudo que não é rotina: formar preço, calcular capital de giro, avaliar se um investimento se paga, comparar regime tributário, montar régua de cobrança, calcular custo real de um funcionário, achar o ponto de equilíbrio. Se você perguntar algo que é rotina fechada, ele te manda para o projeto certo.

Você não precisa instalar todos. Muita gente instala a Reconciliação, o Fecho e o Analista, e já resolve o mês inteiro.

Os dois bónus ficam fora dessa esteira e resolvem dores próprias: a **Régua de Cobrança** cuida do dinheiro que já foi faturado e não entrou, e a **Virada de Ano** prepara os subsídios de férias e de Natal, as provisões e o orçamento do ano seguinte.

## O que vai precisar

- Uma conta no Claude. Funciona no plano gratuito, com limite de uso menor
- Seu extrato bancário em CSV, Excel, PDF ou copiado do internet banking
- Se tiver, o controlo interno ou razão do mesmo período

## Uma coisa importante sobre o resultado

Estes projetos foram configurados para **nunca inventar lançamento**. Se faltar dado, eles pedem. Se a conta não fechar, eles dizem que não fechou e mostram a diferença. Quando deduzem a natureza de um lançamento pelo histórico do banco, marcam como inferido para você conferir.

Isso é proposital. Relatório bonito que esconde pendência não serve para fechar mês.

O que sai daqui é insumo para o seu trabalho, não substituto da sua conferência.

Dúvidas comuns estão na secção **Perguntas frequentes**, no fim deste guia.
