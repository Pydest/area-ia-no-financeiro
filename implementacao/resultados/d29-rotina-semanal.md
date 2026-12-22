# Rotina semanal de 30 minutos com o Claude

Departamento financeiro da Albarrã (caso fictício). Bloco fixo: **segunda-feira, 16h30 às 17h00**, depois da previsão de tesouraria da manhã. Se calhar num dia D+1 a D+3 do fecho, passa para quinta-feira à mesma hora.

## Todas as semanas (10 min)

| Min | O quê | Onde |
|---|---|---|
| 0-5 | Registar o tempo real das tarefas da semana na folha «Horas depois» (copiar de `tarefas-mensais.xlsx` e acrescentar a coluna) | Pasta /Fecho |
| 5-10 | Ler as correções que fez ao Claude durante a semana. Se a mesma correção apareceu 2 vezes, vai para as instruções do projeto ou para o prompt-modelo | Projeto do departamento |

## Rotação de 20 min por semana do mês

| Semana | Momento do mês | Foco dos 20 min | Resultado |
|---|---|---|---|
| 1 | Fecho (D+1 a D+8) | Sem melhorias: só anotar o que falhou no fecho (máximo 5 linhas) | Lista de falhas do fecho |
| 2 | Depois do fecho | Atualizar a skill de reconciliação e os prompts M01 a M10 com as falhas da semana 1; testar uma vez com os ficheiros do mês | Skill e prompts v+1 |
| 3 | Meio do mês | Automatizar uma tarefa nova do `tarefas-mensais.xlsx` que ainda não tem prompt (próximas: corrida de pagamentos, arquivo digital, conferência do IVA) | 1 prompt-modelo novo |
| 4 | Antes do fecho seguinte | Rever o manual de procedimentos (o que mudou de passos ou responsáveis) e preparar a lista de pendentes para D+1 | Manual atualizado e pendentes prontos |

## Como medir o tempo poupado

1. Coluna «Horas antes»: as 45,5 h/mês de `tarefas-mensais.xlsx`.
2. Coluna «Horas depois»: o tempo real, medido no 2.º mês completo (o 1.º inclui aprendizagem e parece sempre pior).
3. Diferença por tarefa e total. Se uma tarefa não baixou em 2 meses, a causa é quase sempre a mesma: ficheiros que chegam tarde ou um formato que mudou. Corrigir a causa, não o prompt.

## Regras da rotina

- 30 minutos são 30 minutos: o que não couber passa para a semana seguinte.
- Cada alteração a uma instrução, skill ou prompt fica datada no topo do ficheiro (v1, v2, ...).
- Uma vez por trimestre, partilhar com a gerência a folha de horas antes e depois.
