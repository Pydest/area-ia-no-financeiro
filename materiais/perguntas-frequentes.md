# Perguntas frequentes

## Sobre a instalação

**Preciso pagar o Claude?**
Não para começar. Projects funciona na conta gratuita, com limite menor de uso por período. Se você fecha o mês de uma empresa só, o gratuito costuma dar conta. Se atende vários clientes, o plano pago compensa rápido.

**Por que eu tenho que criar os projetos na mão?**
Porque o Claude não permite importar um Project por ficheiro. Não existe atalho, nem para mim nem para ninguém. São uns 3 minutos por projeto, uma vez só na vida. Depois disso você nunca mais mexe na configuração.

**Preciso instalar os sete de uma vez?**
Não. Instale o que você usa. A maioria começa pela reconciliação e pelo fecho, que são os que doem mais.

**Instalei e o Claude não está a seguir as instruções.**
Confira duas coisas: se o texto foi colado no campo de **instruções do projeto** e não numa conversa comum, e se os ficheiros da pasta `conhecimento` foram anexados ao projeto. Sem o conhecimento anexado, ele responde genérico.

## Sobre os dados

**Meu extrato está uma bagunça, com cabeçalho do banco, linhas de saldo no meio, tudo em maiúscula.**
É exatamente o que os projetos esperam. Os ficheiros de exemplo que vêm junto são propositalmente sujos, iguais ao que o banco entrega. Você não precisa limpar nada antes.

**Posso mandar PDF em vez de CSV?**
Pode. O Claude lê PDF de extrato. CSV e Excel funcionam melhor porque não dependem de leitura de layout, mas PDF resolve.

**Meu plano de contas é diferente do que está no glossário.**
Mande o seu junto na primeira conversa e diga "use este plano de contas". Ele passa a valer sobre o do glossário. Se você usa sempre o mesmo, substitua o ficheiro `glossario-contas.md` pelo seu dentro do projeto.

**Ele pediu uma coluna que eu não tenho.**
Responda o que você tem. Os projetos foram escritos para entregar o que dá com o dado disponível e listar explicitamente o que ficou pendente por falta de informação, em vez de travar.

**Posso usar com dados reais de cliente?**
Essa decisão é a sua e depende do seu contrato e da política do cliente. Se preferir testar antes, use os ficheiros da pasta `exemplo` de cada projeto: são de uma empresa fictícia e cobrem os casos difíceis.

## Sobre o resultado

**Os números vieram errados.**
Confira primeiro se o dado de entrada estava completo. Depois, olhe a secção de itens inferidos: quando o extrato não diz a natureza do lançamento, o Claude deduz pelo histórico e marca como inferido justamente para você conferir. Se a inferência estiver errada, corrija na conversa e ele refaz.

**A reconciliação não fechou.**
Isso pode estar certo. Diferença que sobra depois da prova dos saldos costuma ser lançamento faltando de um dos lados, não erro de cálculo. O projeto aponta os candidatos mais prováveis. Diferença acima de 1% do movimento do mês quase nunca é arredondamento.

**Ele classificou uma despesa na categoria errada.**
Diga qual é a certa. Se for um caso que se repete todo mês, adicione a regra no ficheiro de conhecimento do projeto e ele passa a acertar sozinho nos próximos meses.

**A saída veio diferente do mês passado.**
Não deveria. Se o formato mudou, provavelmente o ficheiro de conhecimento não está anexado ou você conversou fora do Project. O formato fixo é o que o ficheiro de instruções garante.

## Sobre uso profissional

**Posso usar para vários clientes?**
Sim. O caminho mais organizado é um Project por cliente, com o mesmo conjunto de instruções e o plano de contas específico daquele cliente no conhecimento.

**Posso revender ou entregar isso para meu cliente?**
Não. A licença é de uso próprio, para você e a empresa em que você trabalha ou presta serviço. Usar nos clientes que você atende é uso próprio. Repassar os ficheiros, revender ou publicar não é.

**Vocês atualizam?**
Quando o Claude muda alguma coisa relevante em Projects, a instrução é revisada e você recebe pela área de membros. Sem mensalidade.
