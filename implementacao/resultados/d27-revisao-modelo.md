# Revisão do modelo de projeção 2027 (v3, outubro)

Ficheiro revisto: `modelo-financeiro-2027.xlsx`. Cópia corrigida: `d27-modelo-financeiro-2027-corrigido.xlsx` (células alteradas a amarelo, folha «Registo de alterações»). Caso Albarrã, empresa fictícia.

**Conclusão:** o modelo não está pronto para ir à gerência. Tem 6 erros, 4 de prioridade alta. Hoje mostra um resultado antes de impostos de 155.096,02 €; corrigido dá 132.266,86 € (-22.829,16 €), e a tesouraria deixa de dar #REF! a partir de março.

## Erros, por prioridade

| # | Prioridade | Folha e célula | Problema | Correção | Impacto |
|---|---|---|---|---|---|
| 1 | Alta | Pressupostos!B20 | `=#REF!`: o investimento vinha de um ficheiro que já não existe; propaga-se a Tesouraria!D11 e a todos os saldos de março a dezembro | Escrever 40.000 € (carrinha 22-QT-91, março) | Saldo de tesouraria volta a calcular: mínimo de 50.321,53 € em março, 149.152,15 € em dezembro |
| 2 | Alta | Projeção!B14:M14 | `=B12-B13`: as depreciações já estão negativas, por isso o EBIT soma-as em vez de as subtrair | `=B12+B13` (e seguintes) | EBIT e resultado sobreavaliados em 58.000,00 € (2 × 29.000) |
| 3 | Alta | Projeção!M11 | `=M10`: subsídio de Natal somado em dezembro, mas Pressupostos!B10 (346.900 €) já inclui os subsídios | Pôr 0 (ou apagar a linha 11) | Pessoal sobreavaliado em 29.920,13 €; dezembro deixa de ter EBITDA negativo |
| 4 | Alta | Projeção!N9 | `=SUM(B9:L9)`: o total dos FSE deixa dezembro de fora | `=SUM(B9:M9)` | Total FSE 153.058,13 € passa a 166.972,50 € (+13.914,38 €); o total volta a bater com o EBITDA |
| 5 | Média | Projeção!G6 | Vendas de junho escritas à mão (168.500) | Repor `=Pressupostos!$B$5*(1+Pressupostos!$B$6)/12*G5` | Vendas de junho subavaliadas em 14.916,80 € (corretas: 183.416,80 €) |
| 6 | Média | Pressupostos!B12 | IVA a 21 % (a taxa normal é 23 %) e aplicado a tudo, quando água e conservas são a 6 % e vinhos a 13 % | Taxa média ponderada (17 % pelas vendas de 2026; 18,8 % em novembro) ou separar por taxa | Recebimentos, pagamentos e IVA entregue mal calculados |

Efeito no resultado antes de impostos: 155.096,02 € - 58.000,00 € (erro 2) + 29.920,13 € (erro 3) + 5.250,71 € (margem do erro 5) = 132.266,86 €. Os erros 1, 4 e 6 não mexem no resultado, mexem na tesouraria e nos totais.

## Outros problemas (não corrigidos: decisão da responsável financeira)

1. PMR de 30 dias e PMP de 35 dias não são usados: a Tesouraria recebe e paga no próprio mês. O PMR real ronda 58 dias: o que se vende num mês só entra quase dois meses depois, e o modelo ignora esse desfasamento (cada 10 dias de PMR valem cerca de 65.000 € de tesouraria, ver dia 25).
2. IRC calculado mês a mês só sobre meses positivos. O IRC é anual: um mês negativo reduz o imposto do ano.
3. Margem bruta constante de 35,2 % e crescimento de 5 % igual em tudo: não reflete o equipamento do Miradouro nem a subida das compras. O orçamento de 3 cenários (dia 25) substitui estas duas linhas.
4. Saldo inicial de 85.000 € escrito à mão: ligar à previsão de dezembro (dia 13).
5. O IVA é aplicado às rendas e aos seguros, que são isentos.

## Como confirmar

- Abrir as duas versões e comparar Projeção!N16: 155.096,02 € (original) e 132.266,86 € (corrigida).
- Projeção!G14 no original (17.894,17 €) é maior do que G12 (15.477,50 €): sinal de que o EBIT está a somar as depreciações.
- Fórmulas > Mostrar fórmulas: na linha 6, a coluna G é a única sem fórmula.
