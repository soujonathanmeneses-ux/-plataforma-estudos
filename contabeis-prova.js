/* =========================================================
   CONTABILIDADE BÁSICA — foco na prova
   - Questões no estilo do professor (afirmativas I, II, III)
   - Temas conceituais: conceito, patrimônio, origens, contas,
     atos e fatos, livros, regimes e princípios
   Roda depois de contabilidade.js e completa a matéria.
   ========================================================= */
(function () {
  var M = (window.MATERIAS || []).filter(function (m) { return m.id === "contabil"; })[0];
  if (!M) return;

  M.nome = "Contabilidade Básica";
  M.descricao = "Teoria para a prova (patrimônio, contas, fatos, livros, regimes) + razonetes, balancete e balanço.";
  M.grupos = [
    { id: "g0", nome: "Prova · estratégia e simulado" },
    { id: "g1", nome: "Teoria da Contabilidade Básica" },
    { id: "g2", nome: "Do lançamento ao balanço (razonete)" }
  ];

  /* ---------- gerador de questões de afirmativas ---------- */
  var ROM = ["I", "II", "III", "IV"];
  function rotulo(set, n) {
    if (set.length === n) return "Todas as afirmativas estão corretas.";
    if (set.length === 0) return "Nenhuma das afirmativas está correta.";
    if (set.length === 1) return "Apenas a afirmativa " + ROM[set[0]] + " está correta.";
    return "Apenas as afirmativas " + set.slice(0, -1).map(function (i) { return ROM[i]; }).join(", ") + " e " + ROM[set[set.length - 1]] + " estão corretas.";
  }
  function combos(n) { var out = []; for (var m = 0; m < (1 << n); m++) { var s = []; for (var i = 0; i < n; i++) if (m & (1 << i)) s.push(i); out.push(s); } return out; }
  function key(s) { return s.join(","); }
  function dist(a, b) { var d = 0; for (var i = 0; i < 4; i++) if ((a.indexOf(i) >= 0) !== (b.indexOf(i) >= 0)) d++; return d; }
  function rnd(seed) { return function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }; }
  function montar(q, idx) {
    var n = q.a.length, certo = [];
    q.a.forEach(function (a, i) { if (a[1]) certo.push(i); });
    var todos = combos(n), r = rnd(idx * 7 + 11);
    var cand = todos.filter(function (c) { return key(c) !== key(certo); });
    cand.sort(function (x, y) { return dist(x, certo) - dist(y, certo) || r() - 0.5; });
    var esc = [certo];
    var tudo = todos[todos.length - 1], nada = [];
    if (key(certo) !== key(tudo)) esc.push(tudo);
    if (key(certo) !== key(nada)) esc.push(nada);
    cand.forEach(function (c) { if (esc.length < 5 && !esc.some(function (e) { return key(e) === key(c); })) esc.push(c); });
    for (var i = esc.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = esc[i]; esc[i] = esc[j]; esc[j] = t; }
    var enun = (q.p || "Analise as afirmativas a seguir:") + "\n" + q.a.map(function (a, i) { return ROM[i] + ". " + a[0]; }).join("\n");
    var exp = q.a.map(function (a, i) { return "**" + ROM[i] + " — " + (a[1] ? "Correta" : "Errada") + ".** " + (a[2] || ""); }).join("\n");
    return { q: enun, o: esc.map(function (s) { return rotulo(s, n); }), c: esc.findIndex(function (s) { return key(s) === key(certo); }), e: exp, t: q.t };
  }

  /* ---------- banco de questões (estilo do professor) ----------
     a: [texto, correta?, explicação]   t: tema relacionado */
  var AF = [
    { t: "c-conceito", a: [
      ["O objeto de estudo da Contabilidade é o patrimônio das entidades.", true, "O objeto é o patrimônio."],
      ["O objetivo da Contabilidade é fornecer informações úteis sobre o patrimônio e suas variações aos usuários.", true, "Esse é o objetivo (ou finalidade) da Contabilidade."],
      ["A Contabilidade só se aplica a empresas com fins lucrativos.", false, "Aplica-se a qualquer entidade econômico-administrativa: com ou sem fins lucrativos, órgãos públicos, associações etc."]] },
    { t: "c-conceito", a: [
      ["A Contabilidade é uma ciência exata, como a Matemática.", false, "É uma **ciência social**, porque estuda o patrimônio, que é movimentado pela ação humana."],
      ["A Contabilidade é uma ciência social que estuda, registra e controla o patrimônio.", true, ""],
      ["O campo de aplicação da Contabilidade se restringe às indústrias.", false, "Abrange todas as entidades econômico-administrativas."]] },
    { t: "c-conceito", a: [
      ["Administradores e gerentes são usuários internos da informação contábil.", true, ""],
      ["Bancos, fornecedores e o governo são usuários externos.", true, ""],
      ["O fisco (governo) não utiliza a informação contábil.", false, "O fisco é usuário externo: usa a contabilidade para fiscalizar e cobrar tributos."]] },
    { t: "c-conceito", a: [
      ["Escrituração é a técnica de registrar os fatos contábeis nos livros.", true, ""],
      ["Auditoria é a técnica de elaborar as demonstrações contábeis.", false, "Auditoria **examina e verifica** se os registros e demonstrações estão corretos. Quem elabora é a técnica das demonstrações contábeis."],
      ["Análise das demonstrações é a técnica de interpretar os relatórios contábeis.", true, ""]] },
    { t: "c1", a: [
      ["Patrimônio é o conjunto de bens, direitos e obrigações de uma entidade, avaliável em moeda.", true, ""],
      ["Os direitos a receber fazem parte do aspecto negativo do patrimônio.", false, "Direitos são parte **positiva** (Ativo). O aspecto negativo são as obrigações (Passivo)."],
      ["As obrigações com terceiros compõem o Passivo.", true, ""]] },
    { t: "c1", a: [
      ["O Patrimônio Líquido é a soma do Ativo com o Passivo.", false, "PL = Ativo − Passivo."],
      ["Obrigações são valores que a empresa tem a receber de terceiros.", false, "Obrigações são valores **a pagar**. Valores a receber são direitos."],
      ["Bens intangíveis, como marcas e softwares, não podem fazer parte do patrimônio.", false, "Bens intangíveis (marcas, patentes, softwares) também fazem parte do patrimônio."]] },
    { t: "c1", a: [
      ["Quando o Ativo é maior que o Passivo, a situação líquida é positiva.", true, "PL > 0: situação superavitária."],
      ["Passivo a descoberto ocorre quando o Passivo é maior que o Ativo.", true, "PL negativo: os bens e direitos não cobrem as dívidas."],
      ["Quando o Ativo é igual ao Passivo, o PL é igual ao Ativo.", false, "Se A = P, o PL é **nulo** (zero)."]] },
    { t: "c1", a: [
      ["Quando não há obrigações (Passivo igual a zero), o PL é igual ao Ativo.", true, "É a situação mais favorável: tudo pertence aos sócios."],
      ["PL negativo indica que os bens e direitos não são suficientes para pagar as obrigações.", true, ""],
      ["PL nulo significa que a empresa não possui bens.", false, "PL nulo significa que bens e direitos são **iguais** às obrigações. A empresa pode ter muitos bens."]] },
    { t: "c1", a: [
      ["Mercadorias destinadas à revenda são bens de venda.", true, ""],
      ["Veículos usados nas entregas são bens de uso.", true, ""],
      ["Um imóvel alugado a terceiros para gerar renda é um bem de venda.", false, "É **bem de renda** (investimento), não bem de venda."]] },
    { t: "c-origens", a: [
      ["O Ativo representa as aplicações de recursos.", true, ""],
      ["O Passivo e o Patrimônio Líquido representam as origens de recursos.", true, ""],
      ["O capital de terceiros fica registrado no Patrimônio Líquido.", false, "Capital de terceiros = **Passivo**. Capital próprio = PL."]] },
    { t: "c-origens", a: [
      ["Capital próprio corresponde ao Patrimônio Líquido.", true, ""],
      ["O capital total à disposição da empresa é igual ao Ativo total.", true, "Capital à disposição = capital próprio + capital de terceiros = Ativo."],
      ["O capital social é sempre igual ao Patrimônio Líquido.", false, "O PL inclui capital social **mais** lucros, reservas ou menos prejuízos. Só são iguais em casos específicos, como na abertura da empresa."]] },
    { t: "c-origens", a: [
      ["Capital social é o valor investido pelos sócios na empresa.", true, ""],
      ["Capital de terceiros é o mesmo que Patrimônio Líquido.", false, "Capital de terceiros é o Passivo."],
      ["Prejuízo aumenta o Patrimônio Líquido.", false, "Prejuízo **diminui** o PL; lucro aumenta."]] },
    { t: "c-contas", a: [
      ["Contas patrimoniais representam bens, direitos, obrigações e Patrimônio Líquido.", true, ""],
      ["Contas de resultado representam receitas e despesas.", true, ""],
      ["As contas de resultado aparecem detalhadas no Balanço Patrimonial.", false, "Receitas e despesas aparecem na **DRE**. No balanço aparece só o resultado final, dentro do PL."]] },
    { t: "c-contas", a: [
      ["As contas do Ativo têm natureza devedora.", true, ""],
      ["As contas de despesa têm natureza credora.", false, "Despesas têm natureza **devedora** (aumentam a débito)."],
      ["As contas de receita têm natureza credora.", true, ""]] },
    { t: "c-contas", a: [
      ["O Ativo aumenta por débito.", true, ""],
      ["O Passivo aumenta por crédito.", true, ""],
      ["O Patrimônio Líquido diminui por crédito.", false, "O PL **aumenta** por crédito e diminui por débito."]] },
    { t: "c-contas", a: [
      ["Débito significa algo ruim para a empresa e crédito, algo bom.", false, "Débito e crédito são apenas **lados** do lançamento (esquerdo e direito), não juízo de valor."],
      ["Toda conta do Passivo apresenta saldo devedor.", false, "Contas do Passivo têm saldo **credor**."],
      ["Em um lançamento, o total debitado pode ser maior que o total creditado.", false, "Pelas partidas dobradas, débitos = créditos sempre."]] },
    { t: "c2", a: [
      ["Pelo método das partidas dobradas, a todo débito corresponde um crédito de igual valor.", true, ""],
      ["A soma dos débitos é igual à soma dos créditos.", true, ""],
      ["O método das partidas dobradas foi difundido por Luca Pacioli no século XV.", true, "Frei Luca Pacioli, 1494."]] },
    { t: "c2", a: [
      ["O lançamento de 3ª fórmula tem vários débitos e um único crédito.", true, ""],
      ["O lançamento de 4ª fórmula tem um débito e vários créditos.", false, "Isso é a **2ª fórmula**. A 4ª tem vários débitos e vários créditos."],
      ["O lançamento de 1ª fórmula tem um débito e um crédito.", true, ""]] },
    { t: "c2", a: [
      ["Local e data são elementos essenciais do lançamento.", true, ""],
      ["O histórico é a descrição resumida do fato registrado.", true, ""],
      ["Conta debitada, conta creditada e valor são elementos essenciais do lançamento.", true, ""]] },
    { t: "c-fatos", a: [
      ["Atos administrativos não alteram o patrimônio e, em regra, não são contabilizados.", true, ""],
      ["A contratação de um funcionário é um fato contábil.", false, "Contratar é **ato administrativo**: ainda não altera o patrimônio. O pagamento do salário é que é fato."],
      ["O pagamento de salários é um fato contábil.", true, ""]] },
    { t: "c-fatos", a: [
      ["Fatos contábeis não alteram o patrimônio.", false, "Fato contábil é justamente o acontecimento que **altera** o patrimônio."],
      ["Atos administrativos são sempre registrados em contas patrimoniais.", false, "Atos administrativos não alteram o patrimônio; em regra não são contabilizados."],
      ["Fato contábil é todo acontecimento que provoca alteração no patrimônio.", true, ""]] },
    { t: "c-fatos", a: [
      ["Fatos permutativos não alteram o Patrimônio Líquido.", true, "Só trocam elementos entre si."],
      ["A compra de mercadorias à vista é um fato permutativo.", true, "Sai dinheiro, entra mercadoria: o PL não muda."],
      ["O pagamento de aluguel é um fato permutativo.", false, "Aluguel é **despesa**: fato **modificativo diminutivo**."]] },
    { t: "c-fatos", a: [
      ["Fatos modificativos alteram o Patrimônio Líquido.", true, ""],
      ["O pagamento de uma dívida a fornecedor, sem juros, é fato modificativo.", false, "É **permutativo**: diminui o Ativo e o Passivo no mesmo valor; o PL não muda."],
      ["O recebimento de juros é fato modificativo aumentativo.", true, "Juros recebidos são receita: aumentam o PL."]] },
    { t: "c-fatos", a: [
      ["Fato misto envolve, ao mesmo tempo, uma permuta e uma alteração no PL.", true, ""],
      ["O pagamento de uma duplicata com juros é fato misto diminutivo.", true, "Paga a dívida (permuta) + despesa de juros (diminui o PL)."],
      ["O recebimento de uma duplicata com juros cobrados do cliente é fato misto aumentativo.", true, "Recebe o direito (permuta) + receita de juros (aumenta o PL)."]] },
    { t: "c-livros", a: [
      ["O Livro Diário registra os fatos em ordem cronológica, dia a dia.", true, ""],
      ["O Livro Razão registra a movimentação de cada conta separadamente.", true, ""],
      ["O Livro Diário é dispensável para as empresas comerciais.", false, "O Diário é **obrigatório** pela legislação comercial (Código Civil, art. 1.180)."]] },
    { t: "c-livros", a: [
      ["O Livro Diário é obrigatório pela legislação comercial.", true, "Código Civil, art. 1.180, e Lei 6.404/76."],
      ["O Livro Razão é obrigatório para empresas tributadas pelo Lucro Real.", true, "Exigência da legislação fiscal (Lei 8.218/91, art. 14)."],
      ["O Livro Caixa registra a movimentação do dinheiro: entradas e saídas.", true, ""]] },
    { t: "c-livros", a: [
      ["O Diário deve ser escriturado em idioma e moeda nacionais.", true, "Código Civil, art. 1.183."],
      ["O Diário pode ter rasuras e entrelinhas, desde que rubricadas pelo contador.", false, "São **proibidos** intervalos em branco, entrelinhas, borrões, rasuras, emendas e transportes para as margens."],
      ["O Diário deve seguir a ordem cronológica, sem espaços em branco.", true, ""]] },
    { t: "c4", a: [
      ["O balancete de verificação confere se o total dos débitos é igual ao dos créditos.", true, ""],
      ["O balancete é um livro obrigatório pela legislação comercial.", false, "Balancete é um **relatório** de verificação, não um livro obrigatório."],
      ["Um balancete que fecha garante que não houve nenhum erro de lançamento.", false, "Lançar na conta errada ou esquecer um fato inteiro mantém o equilíbrio. Fechar não prova que está tudo certo."]] },
    { t: "c3", a: [
      ["O razonete é uma forma simplificada do Livro Razão, desenhada em T.", true, ""],
      ["No razonete, os débitos ficam do lado direito.", false, "Débitos à **esquerda**; créditos à direita."],
      ["O saldo é devedor quando a soma dos débitos supera a dos créditos.", true, ""]] },
    { t: "c5", a: [
      ["No balanço, o Ativo é ordenado em ordem decrescente de liquidez.", true, ""],
      ["O Passivo é ordenado por ordem de exigibilidade (vencimento).", true, ""],
      ["O Balanço Patrimonial é uma “fotografia” do patrimônio em uma determinada data.", true, ""]] },
    { t: "c6", a: [
      ["A DRE apura o lucro ou o prejuízo de um período.", true, ""],
      ["A compra de um veículo à vista é registrada como despesa na DRE.", false, "Veículo é **bem** (Ativo). Compra de bem não é despesa."],
      ["O lucro do período aumenta o Patrimônio Líquido.", true, ""]] },
    { t: "c-regimes", a: [
      ["Pelo regime de competência, receitas e despesas são reconhecidas no período em que ocorrem, independentemente de recebimento ou pagamento.", true, ""],
      ["O regime de caixa considera o momento do efetivo recebimento ou pagamento.", true, ""],
      ["A contabilidade das empresas adota, como regra, o regime de caixa.", false, "A regra é o **regime de competência**."]] },
    { t: "c-regimes", a: [
      ["Pelo princípio da Entidade, o patrimônio da empresa não se confunde com o patrimônio dos sócios.", true, ""],
      ["Pagar uma conta pessoal do sócio com dinheiro da empresa, sem registro, respeita o princípio da Entidade.", false, "Viola a Entidade: mistura o patrimônio do sócio com o da empresa."],
      ["O princípio da Continuidade pressupõe que a empresa continuará operando no futuro previsível.", true, ""]] },
    { t: "c-regimes", a: [
      ["Um salário de dezembro pago em janeiro é despesa de dezembro pelo regime de competência.", true, ""],
      ["Uma venda a prazo só entra no resultado quando o cliente paga, pelo regime de competência.", false, "Pela competência, a receita entra **no mês da venda**, mesmo a prazo."],
      ["O regime de competência e o de caixa sempre geram o mesmo resultado no mês.", false, "Podem dar resultados diferentes sempre que há vendas a prazo, despesas a pagar ou antecipadas."]] }
  ];
  var AFQ = AF.map(montar);

  /* questões de “assinale a INCORRETA / EXCETO” */
  var EX = [
    { t: "c-livros", q: "Sobre os livros contábeis, assinale a alternativa **INCORRETA**:", o: ["O Diário registra os fatos em ordem cronológica.", "O Razão registra os fatos por conta.", "O Diário pode conter borrões e rasuras, desde que justificados.", "O Diário deve ser escriturado em idioma e moeda nacionais.", "O Livro Caixa controla entradas e saídas de dinheiro."], c: 2, e: "O Código Civil (art. 1.183) proíbe borrões, rasuras, emendas, entrelinhas e espaços em branco no Diário." },
    { t: "c-fatos", q: "São exemplos de fatos permutativos, **EXCETO**:", o: ["Compra de mercadorias a prazo.", "Pagamento de uma dívida a fornecedor, sem juros.", "Recebimento de um cliente, sem juros.", "Pagamento de salários do mês.", "Compra de um veículo à vista."], c: 3, e: "Salário é despesa: fato **modificativo diminutivo**. Os outros só trocam elementos sem mudar o PL." },
    { t: "c1", q: "Uma empresa tem Ativo de R$ 50.000 e Passivo de R$ 60.000. Essa situação patrimonial é chamada de:", o: ["Situação líquida positiva.", "Situação líquida nula.", "Passivo a descoberto.", "Inexistência de passivo.", "Situação superavitária."], c: 2, e: "Passivo maior que Ativo → PL negativo (−10.000) = **passivo a descoberto**." },
    { t: "c-contas", q: "Assinale a alternativa que contém **apenas** contas de natureza credora:", o: ["Caixa, Fornecedores e Capital Social.", "Fornecedores, Capital Social e Receita de Vendas.", "Despesa com Aluguel, Bancos e Receita de Serviços.", "Veículos, Salários a Pagar e Mercadorias.", "Clientes, Capital Social e Despesa com Energia."], c: 1, e: "Passivo (Fornecedores), PL (Capital) e Receita são credoras. Caixa, Bancos, Veículos, Mercadorias, Clientes e Despesas são devedoras." },
    { t: "c-conceito", q: "Assinale a alternativa **INCORRETA** sobre a Contabilidade:", o: ["Seu objeto é o patrimônio.", "É uma ciência social.", "Seus usuários podem ser internos ou externos.", "Aplica-se somente às sociedades anônimas.", "Tem como objetivo fornecer informações para a tomada de decisão."], c: 3, e: "Aplica-se a todas as entidades, não só às S/A." },
    { t: "c-regimes", q: "A empresa vendeu mercadorias em março para receber em maio. Pelo regime de competência, a receita deve ser reconhecida em:", o: ["Maio, quando receber.", "Março, quando vendeu.", "Metade em março e metade em maio.", "Somente no fim do ano.", "Não é receita, é um direito."], c: 1, e: "Competência = no período em que o fato ocorre (a venda)." }
  ];

  function nos(tid) { return AFQ.filter(function (q) { return q.t === tid; }).concat(EX.filter(function (q) { return q.t === tid; })); }

  /* flashcards de certo/errado a partir das afirmativas */
  var CE = [];
  AF.forEach(function (q) { q.a.forEach(function (a) { CE.push(["Certo ou errado?\n" + a[0], (a[1] ? "**Certo.** " : "**Errado.** ") + (a[2] || "")]); }); });

  /* ---------- temas novos ---------- */
  var prova = {
    id: "c-prova", num: 0, grupo: "g0",
    titulo: "Estratégia de prova: afirmativas I, II, III",
    sub: "Como não se confundir com “apenas I e II”, “todas corretas”, “nenhuma correta”",
    frase: "Nesse tipo de questão, **julgue cada afirmativa sozinha** (certo ou errado), anote do lado e **só depois** olhe as alternativas. O erro quase sempre vem de ler as alternativas antes de decidir.",
    funcoes: [
      ["Julgue uma por uma", "Leia a afirmativa I e escreva C ou E do lado. Depois a II, depois a III. Não pule para as alternativas antes."],
      ["Procure a “pegadinha” da troca", "O professor troca uma palavra: devedora ↔ credora, Ativo ↔ Passivo, permutativo ↔ modificativo, aumenta ↔ diminui, Diário ↔ Razão."],
      ["Desconfie de palavras absolutas", "“Sempre”, “nunca”, “somente”, “apenas”, “qualquer”, “dispensável” costumam tornar a afirmativa errada."],
      ["Monte a resposta e só então procure", "Com C, E, C você sabe que a resposta é “apenas I e III”. Procure exatamente essa combinação."],
      ["Use eliminação", "Se tem certeza que a II está errada, risque toda alternativa que inclui a II (inclusive “todas corretas”)."],
      ["Atenção ao INCORRETA / EXCETO", "Circule a palavra no enunciado. Nesses casos você procura a única afirmação **errada**."]
    ],
    tabela: {
      titulo: "Trocas que mais aparecem (decore os pares)",
      cols: ["Afirmativa errada costuma dizer…", "Mas o certo é…"],
      rows: [
        ["Direitos são parte negativa do patrimônio", "Direitos são **Ativo** (parte positiva)"],
        ["PL = Ativo + Passivo", "**PL = Ativo − Passivo**"],
        ["A = P → PL igual ao Ativo", "A = P → **PL nulo**"],
        ["Capital de terceiros está no PL", "Capital de terceiros = **Passivo**"],
        ["Despesas têm natureza credora", "Despesas são **devedoras**; receitas são credoras"],
        ["Pagamento de aluguel é permutativo", "É **modificativo diminutivo**"],
        ["Pagar fornecedor (sem juros) é modificativo", "É **permutativo**"],
        ["Contratar funcionário é fato contábil", "É **ato administrativo**"],
        ["Balancete é livro obrigatório", "Balancete é **relatório** de verificação"],
        ["Razão registra em ordem cronológica", "**Diário** = cronológico; **Razão** = por conta"],
        ["No razonete, débito à direita", "Débito à **esquerda**"],
        ["Contabilidade adota regime de caixa", "Regra: **regime de competência**"]
      ]
    },
    exemplo: {
      titulo: "Exemplo resolvido",
      texto: "I. Fatos permutativos não alteram o PL. → **C**\nII. Pagamento de aluguel é fato permutativo. → **E** (é despesa: modificativo)\nIII. Compra de mercadoria à vista é permutativa. → **C**\nResultado C-E-C → procure **“Apenas I e III estão corretas”**. Qualquer alternativa com a II (incluindo “todas corretas”) já está eliminada."
    },
    atencao: [
      "Faça o **Quiz** (aba no topo): ele junta todas as questões no estilo da prova, embaralhadas.",
      "Use os **Flashcards** de “certo ou errado”: cada afirmativa do quiz virou um cartão.",
      "Na última questão (razonete), siga a ordem: **lançamentos → razonetes → balancete → balanço**. Treine no **Tema 11** (balancete com saldo anterior, movimento e saldo atual) e na aba **Exercícios**."
    ],
    flash: CE,
    quiz: []
  };

  var conceito = {
    id: "c-conceito", num: 1, grupo: "g1",
    titulo: "Contabilidade: conceito, objeto e usuários",
    sub: "Objeto, objetivo, campo de aplicação, usuários e técnicas",
    frase: "A Contabilidade é a **ciência social** que estuda, registra e controla o **patrimônio** das entidades, para gerar **informações úteis** a quem toma decisões.",
    tabela: {
      titulo: "O que mais cai",
      cols: ["Item", "Resposta"],
      rows: [
        ["Natureza", "**Ciência social** (não é ciência exata)"],
        ["Objeto", "O **patrimônio**"],
        ["Objetivo / finalidade", "Fornecer **informações** sobre o patrimônio e suas variações; **controle** e **planejamento**"],
        ["Campo de aplicação", "**Entidades econômico-administrativas**: empresas, ONGs, associações, órgãos públicos — com ou sem fins lucrativos"],
        ["Usuários internos", "Administradores, gerentes, diretores, funcionários"],
        ["Usuários externos", "Governo/fisco, bancos, fornecedores, clientes, investidores"]
      ]
    },
    conceitos: [
      ["Escrituração", "Técnica de **registrar** os fatos nos livros (Diário, Razão)."],
      ["Demonstrações contábeis", "Técnica de **resumir** os registros em relatórios (Balanço, DRE)."],
      ["Auditoria", "Técnica de **examinar/verificar** se os registros e demonstrações estão corretos."],
      ["Análise das demonstrações", "Técnica de **interpretar** os relatórios (índices, comparações)."],
      ["Entidade econômico-administrativa", "Organização que usa recursos (patrimônio) para atingir um objetivo, com ou sem lucro."]
    ],
    atencao: [
      "Objeto = **patrimônio**. Objetivo = **informação**.",
      "Ciência **social**, não exata.",
      "Aplica-se a **qualquer** entidade, inclusive sem fins lucrativos.",
      "Auditoria **verifica**; não é ela que elabora as demonstrações."
    ],
    flash: [
      ["Qual é o objeto da Contabilidade?", "O patrimônio das entidades."],
      ["Qual é o objetivo da Contabilidade?", "Fornecer informações úteis sobre o patrimônio e suas variações aos usuários."],
      ["A Contabilidade é ciência exata ou social?", "Ciência social."],
      ["Cite as 4 técnicas contábeis", "Escrituração, demonstrações contábeis, auditoria e análise das demonstrações."],
      ["Usuários internos × externos", "Internos: administradores, gerentes, funcionários. Externos: governo, bancos, fornecedores, investidores, clientes."]
    ],
    quiz: [],
    mente: { centro: "Contabilidade", ramos: [
      ["Natureza", ["Ciência social"]],
      ["Objeto e objetivo", ["Objeto: patrimônio", "Objetivo: informação útil", "Controle e planejamento"]],
      ["Usuários", ["Internos: gestores, funcionários", "Externos: fisco, bancos, fornecedores"]],
      ["Técnicas", ["Escrituração", "Demonstrações", "Auditoria", "Análise"]]
    ] }
  };

  var origens = {
    id: "c-origens", num: 3, grupo: "g1",
    titulo: "Origens e aplicações de recursos; tipos de capital",
    sub: "De onde veio o dinheiro e onde ele foi aplicado",
    frase: "O lado direito do balanço (**Passivo + PL**) mostra as **origens** dos recursos; o lado esquerdo (**Ativo**) mostra as **aplicações**. Por isso os dois lados são sempre iguais.",
    tabela: {
      titulo: "Tipos de capital",
      cols: ["Capital", "Onde está", "O que é"],
      rows: [
        ["**Capital social**", "Dentro do PL", "Valor que os sócios investiram (subscrito/integralizado)"],
        ["**Capital próprio**", "= PL", "Recursos dos sócios: capital social + lucros/reservas − prejuízos"],
        ["**Capital de terceiros**", "= Passivo", "Recursos de terceiros: fornecedores, bancos, salários a pagar"],
        ["**Capital total à disposição**", "= Ativo", "Capital próprio + capital de terceiros"],
        ["**Capital de giro**", "Ativo de curto prazo", "Recursos usados na operação do dia a dia (caixa, estoques, clientes)"]
      ]
    },
    conceitos: [
      ["Origens (fontes)", "Passivo (de terceiros) + PL (dos sócios)."],
      ["Aplicações (usos)", "Ativo: onde os recursos foram colocados (caixa, estoque, imóveis)."],
      ["Capital subscrito", "Valor que os sócios se comprometeram a investir."],
      ["Capital integralizado", "Parte do capital que os sócios efetivamente entregaram."],
      ["Capital a integralizar", "Parte prometida ainda não entregue (conta redutora do capital)."]
    ],
    atencao: [
      "Capital de **terceiros = Passivo**; capital **próprio = PL**.",
      "Capital **total à disposição = Ativo**.",
      "Capital social **não é** sempre igual ao PL (o PL tem lucros e prejuízos também)."
    ],
    flash: [
      ["O Ativo representa…", "As aplicações de recursos."],
      ["Passivo + PL representam…", "As origens de recursos."],
      ["Capital de terceiros está em…", "Passivo."],
      ["Capital próprio é igual a…", "Patrimônio Líquido."],
      ["Capital total à disposição é igual a…", "Ativo total."]
    ],
    quiz: [],
    mente: { centro: "Origens × Aplicações", ramos: [
      ["Origens", ["Passivo · capital de terceiros", "PL · capital próprio"]],
      ["Aplicações", ["Ativo · bens e direitos", "Capital total à disposição"]],
      ["Capital social", ["Subscrito", "Integralizado", "A integralizar"]]
    ] }
  };

  var contas = {
    id: "c-contas", num: 4, grupo: "g1",
    titulo: "Contas: patrimoniais, de resultado e natureza",
    sub: "Plano de contas, saldos devedores e credores",
    frase: "**Conta** é o nome técnico que identifica cada elemento do patrimônio ou do resultado. Há **contas patrimoniais** (Ativo, Passivo, PL) e **contas de resultado** (receitas e despesas).",
    tabela: {
      titulo: "Classificação e natureza",
      cols: ["Grupo", "Tipo", "Natureza", "Aumenta com", "Aparece em"],
      rows: [
        ["Ativo", "Patrimonial", "Devedora", "Débito", "Balanço"],
        ["Passivo", "Patrimonial", "Credora", "Crédito", "Balanço"],
        ["Patrimônio Líquido", "Patrimonial", "Credora", "Crédito", "Balanço"],
        ["Despesas e custos", "De resultado", "Devedora", "Débito", "DRE"],
        ["Receitas", "De resultado", "Credora", "Crédito", "DRE"]
      ]
    },
    conceitos: [
      ["Plano de contas", "Lista organizada de todas as contas que a empresa usa, com códigos e regras de uso."],
      ["Saldo devedor", "Débitos > créditos (típico de Ativo e despesas)."],
      ["Saldo credor", "Créditos > débitos (típico de Passivo, PL e receitas)."],
      ["Conta redutora (retificadora)", "Conta com natureza oposta ao grupo, que reduz seu valor (ex.: Capital a Integralizar no PL)."],
      ["Encerramento", "No fim do período, as contas de resultado são zeradas e o lucro/prejuízo vai para o PL."]
    ],
    atencao: [
      "**Devedoras:** Ativo e Despesas. **Credoras:** Passivo, PL e Receitas.",
      "Contas de resultado vão para a **DRE**, não para o balanço.",
      "Débito/crédito são **lados**, não “ruim/bom”."
    ],
    flash: [
      ["Natureza das contas de despesa", "Devedora."],
      ["Natureza das contas de receita", "Credora."],
      ["O que é plano de contas?", "A lista organizada das contas usadas pela empresa, com códigos e regras."],
      ["Contas de resultado aparecem em qual demonstração?", "Na DRE."]
    ],
    quiz: [],
    mente: { centro: "Contas", ramos: [
      ["Patrimoniais", ["Ativo · devedora", "Passivo · credora", "PL · credora"]],
      ["De resultado", ["Despesas · devedora", "Receitas · credora", "Vão para a DRE"]],
      ["Ferramentas", ["Plano de contas", "Saldo devedor/credor", "Contas redutoras"]]
    ] }
  };

  var fatos = {
    id: "c-fatos", num: 6, grupo: "g1",
    titulo: "Atos e fatos contábeis",
    sub: "Permutativos, modificativos e mistos",
    frase: "**Fato contábil** é o que **altera o patrimônio** e por isso é registrado. **Ato administrativo** não altera o patrimônio (ex.: contratar, assinar contrato) e, em regra, não é contabilizado.",
    tabela: {
      titulo: "Classificação dos fatos",
      cols: ["Tipo", "Efeito no PL", "Exemplos"],
      rows: [
        ["**Permutativo** (qualitativo)", "Não altera o PL — só troca elementos", "Compra de mercadoria à vista ou a prazo; pagamento de fornecedor sem juros; recebimento de cliente sem juros; depósito no banco"],
        ["**Modificativo aumentativo**", "Aumenta o PL (receita)", "Prestação de serviço; recebimento de juros; aluguel recebido"],
        ["**Modificativo diminutivo**", "Diminui o PL (despesa)", "Pagamento de aluguel, salários, energia"],
        ["**Misto aumentativo**", "Permuta + aumento do PL", "Recebimento de duplicata **com juros**; venda de bem com lucro"],
        ["**Misto diminutivo**", "Permuta + redução do PL", "Pagamento de duplicata **com juros**; recebimento com desconto concedido"]
      ]
    },
    conceitos: [
      ["Ato administrativo", "Não altera o patrimônio: admissão de funcionário, assinatura de contrato, envio de pedido."],
      ["Fato contábil", "Altera o patrimônio: compra, venda, pagamento, recebimento."],
      ["Permutativo", "Troca entre elementos; Ativo e Passivo podem mudar, o PL não."],
      ["Modificativo", "Altera o PL por meio de receita (aumenta) ou despesa (diminui)."],
      ["Misto (composto)", "Permuta + modificação no mesmo fato."]
    ],
    atencao: [
      "Pergunta-chave: **o PL mudou?** Não → permutativo. Sim, só receita/despesa → modificativo. Sim + troca de elementos → misto.",
      "Pagar dívida **sem juros** é permutativo; **com juros** é misto diminutivo.",
      "Contratar funcionário = **ato**; pagar o salário = **fato modificativo diminutivo**."
    ],
    flash: [
      ["Fato permutativo", "Não altera o PL; apenas troca elementos do patrimônio."],
      ["Fato modificativo aumentativo", "Aumenta o PL (receita)."],
      ["Fato modificativo diminutivo", "Diminui o PL (despesa)."],
      ["Fato misto", "Permuta + alteração do PL ao mesmo tempo."],
      ["Contratar um funcionário é…", "Ato administrativo."]
    ],
    quiz: [],
    mente: { centro: "Atos × Fatos", ramos: [
      ["Ato administrativo", ["Não altera o patrimônio", "Contratar, assinar contrato"]],
      ["Permutativo", ["PL não muda", "Compra à vista", "Pagar fornecedor"]],
      ["Modificativo", ["Aumentativo · receita", "Diminutivo · despesa"]],
      ["Misto", ["Permuta + PL", "Pagar com juros", "Receber com juros"]]
    ] }
  };

  var livros = {
    id: "c-livros", num: 7, grupo: "g1",
    titulo: "Escrituração e livros contábeis",
    sub: "Diário, Razão, Caixa e formalidades",
    frase: "**Escrituração** é registrar os fatos nos livros. O **Diário** registra em **ordem cronológica**; o **Razão** organiza **por conta**.",
    tabela: {
      titulo: "Principais livros",
      cols: ["Livro", "Como registra", "Obrigatoriedade"],
      rows: [
        ["**Diário**", "Ordem **cronológica**, dia a dia, todos os fatos", "**Obrigatório** pela legislação comercial (Código Civil, art. 1.180; Lei 6.404/76). Autenticado na Junta Comercial."],
        ["**Razão**", "Ordem **sistemática**: a movimentação de **cada conta**", "Obrigatório pela legislação **fiscal** para o Lucro Real (Lei 8.218/91, art. 14)."],
        ["**Caixa**", "Entradas e saídas de **dinheiro**", "Auxiliar. Para ME/EPP do Simples Nacional, a legislação fiscal admite o Livro Caixa."],
        ["**Registro de Inventário**", "Estoques existentes no fim do período", "Exigido pela legislação fiscal."]
      ]
    },
    conceitos: [
      ["Formalidades extrínsecas", "Aspectos externos: encadernação, termos de abertura e encerramento, autenticação na Junta Comercial."],
      ["Formalidades intrínsecas", "Como escriturar: idioma e moeda nacionais, forma contábil, ordem cronológica, sem espaços em branco, entrelinhas, borrões, rasuras, emendas ou transportes para as margens (CC, art. 1.183)."],
      ["Estorno", "Forma correta de corrigir um erro: um lançamento inverso que anula o errado (nunca rasurar)."],
      ["Elementos do lançamento", "Local e data · conta debitada · conta creditada · histórico · valor."],
      ["Balancete", "Relatório de verificação dos saldos — **não** é livro obrigatório."]
    ],
    atencao: [
      "**Diário = cronológico**; **Razão = por conta** (o razonete é o Razão simplificado).",
      "Diário: obrigatório pela legislação **comercial**. Razão: exigido pela legislação **fiscal** (Lucro Real).",
      "Erro no Diário se corrige por **estorno**, nunca com rasura.",
      "Balancete **não** é livro."
    ],
    flash: [
      ["Livro que registra em ordem cronológica", "Diário."],
      ["Livro que registra por conta", "Razão."],
      ["O Diário é obrigatório por qual legislação?", "Comercial (Código Civil, art. 1.180)."],
      ["Como se corrige um erro no Diário?", "Por estorno (lançamento inverso), nunca com rasura."],
      ["Elementos do lançamento", "Local e data, conta debitada, conta creditada, histórico e valor."],
      ["O balancete é livro obrigatório?", "Não. É um relatório de verificação."]
    ],
    quiz: [],
    mente: { centro: "Livros", ramos: [
      ["Diário", ["Cronológico", "Obrigatório (comercial)", "Autenticado na Junta"]],
      ["Razão", ["Por conta", "Exigido no Lucro Real", "Razonete = Razão simplificado"]],
      ["Formalidades", ["Idioma e moeda nacionais", "Sem rasuras e entrelinhas", "Erro → estorno"]],
      ["Lançamento", ["Local e data", "Débito e crédito", "Histórico", "Valor"]]
    ] }
  };

  var regimes = {
    id: "c-regimes", num: 8, grupo: "g1",
    titulo: "Regimes contábeis e princípios",
    sub: "Competência × caixa; Entidade, Continuidade e outros",
    frase: "A Contabilidade usa o **regime de competência**: receitas e despesas entram no período em que **acontecem**, não quando o dinheiro entra ou sai.",
    tabela: {
      titulo: "Competência × Caixa",
      cols: ["", "Competência (regra)", "Caixa"],
      rows: [
        ["Quando reconhece", "Quando o fato **ocorre**", "Quando o dinheiro **entra ou sai**"],
        ["Venda a prazo em março, recebida em maio", "Receita de **março**", "Receita de maio"],
        ["Salário de dezembro pago em janeiro", "Despesa de **dezembro**", "Despesa de janeiro"]
      ]
    },
    conceitos: [
      ["Entidade", "O patrimônio da empresa **não se confunde** com o dos sócios."],
      ["Continuidade", "Presume-se que a empresa vai continuar operando."],
      ["Oportunidade", "Os fatos devem ser registrados no momento certo e de forma completa."],
      ["Registro pelo valor original", "Os elementos são registrados pelo valor da transação."],
      ["Competência", "Receitas e despesas no período em que ocorrem."],
      ["Prudência", "Diante de dúvida, escolher o menor valor para o Ativo e o maior para o Passivo."]
    ],
    atencao: [
      "A regra da contabilidade é **competência**, não caixa.",
      "Misturar conta pessoal do sócio com a empresa fere o princípio da **Entidade**.",
      "Esses princípios vinham da Resolução CFC 750/93 (hoje revogada); continuam sendo cobrados como base teórica."
    ],
    flash: [
      ["Regime de competência", "Receitas e despesas são reconhecidas quando ocorrem, independentemente de pagamento/recebimento."],
      ["Regime de caixa", "Reconhece no momento em que o dinheiro entra ou sai."],
      ["Princípio da Entidade", "O patrimônio da empresa não se confunde com o dos sócios."],
      ["Princípio da Continuidade", "A empresa continuará operando no futuro previsível."]
    ],
    quiz: [],
    mente: { centro: "Regimes e princípios", ramos: [
      ["Regimes", ["Competência · regra", "Caixa · dinheiro"]],
      ["Princípios", ["Entidade", "Continuidade", "Oportunidade", "Valor original", "Competência", "Prudência"]]
    ] }
  };

  var balm = {
    id: "c-balm", num: 11, grupo: "g2",
    titulo: "Balancete completo (modelo da prova) e balanço",
    sub: "Saldo anterior · movimento do dia (débito e crédito) · saldo atual (devedor e credor)",
    frase: "Cada linha do balancete conta a história de uma conta: **onde ela estava** (saldo anterior), **o que aconteceu hoje** (débitos e créditos do dia) e **onde ela terminou** (saldo atual). Os três pares de colunas **sempre fecham**: total devedor = total credor.",
    funcoes: [
      ["Copie o saldo anterior", "Coloque cada valor na coluna do lado em que já estava: Ativo e despesas em **Devedor**; Passivo, PL e receitas em **Credor**. Conta nova no dia fica com “—”."],
      ["Lance os fatos do dia", "Para cada fato, faça D/C. Depois some, **por conta**, tudo que foi debitado (coluna Débito) e tudo que foi creditado (coluna Crédito). É o que você já fez nos razonetes."],
      ["Calcule o saldo atual", "**Lado devedor** = saldo anterior devedor + débitos do dia. **Lado credor** = saldo anterior credor + créditos do dia. O maior lado ganha: a diferença vai na coluna desse lado."],
      ["Confira os três pares", "Some cada coluna. Saldo anterior D = C · Movimento D = C · Saldo atual D = C. Se um par não bate, o erro está naquele pedaço."],
      ["Apure o resultado", "Receitas − Despesas = lucro (ou prejuízo). Receitas e despesas **não vão** para o balanço."],
      ["Monte o balanço", "Ativo: contas do Ativo com o saldo atual. Passivo: obrigações. PL: capital **+ lucro** (ou − prejuízo). Total do Ativo = Passivo + PL."]
    ],
    formulas: [
      ["Conta de saldo devedor", "Saldo atual = anterior + débitos − créditos", "Ativo e despesas (natureza devedora)."],
      ["Conta de saldo credor", "Saldo atual = anterior + créditos − débitos", "Passivo, PL e receitas (natureza credora)."],
      ["Conferência", "Σ Devedor = Σ Credor", "Vale para o saldo anterior, para o movimento e para o saldo atual."],
      ["Balanço", "Ativo = Passivo + PL", "PL = Capital + Lucro (ou − Prejuízo)."]
    ],
    balancetes: [
      { curto: "Exemplo 1 · primeiro dia", titulo: "Exemplo 1 · Primeiro dia da empresa (sem saldo anterior)",
        enunciado: "A empresa começou hoje, então **não há saldo anterior**: toda a coluna fica com “—”. O saldo atual sai só do movimento.",
        contas: [["Caixa", "A"], ["Bancos", "A"], ["Mercadorias", "A"], ["Fornecedores", "P"], ["Capital Social", "PL"], ["Receita de Serviços", "R"]],
        fatos: [
          ["Os sócios integralizam o capital em dinheiro: 20.000.", [["D", "Caixa", 20000], ["C", "Capital Social", 20000]]],
          ["Depósito do caixa no banco: 12.000.", [["D", "Bancos", 12000], ["C", "Caixa", 12000]]],
          ["Compra de mercadorias a prazo: 5.000.", [["D", "Mercadorias", 5000], ["C", "Fornecedores", 5000]]],
          ["Pagamento de metade da dívida aos fornecedores, pelo banco: 2.500.", [["D", "Fornecedores", 2500], ["C", "Bancos", 2500]]],
          ["Prestação de serviço recebida em dinheiro: 1.200.", [["D", "Caixa", 1200], ["C", "Receita de Serviços", 1200]]]
        ] },
      { curto: "Exemplo 2 · com saldo anterior", titulo: "Exemplo 2 · Com saldo anterior (o modelo que mais cai)",
        enunciado: "A empresa já tinha saldos do dia anterior. Note que **Caixa recebe e paga no mesmo dia**: some todos os débitos e todos os créditos antes de calcular o saldo.",
        contas: [["Caixa", "A", 10000, 0], ["Bancos", "A", 5000, 0], ["Mercadorias", "A", 8000, 0], ["Móveis e Utensílios", "A", 7000, 0], ["Fornecedores", "P", 0, 6000], ["Capital Social", "PL", 0, 24000], ["Receita de Serviços", "R"], ["Despesa com Aluguel", "D"]],
        fatos: [
          ["Prestação de serviço à vista, em dinheiro: 3.000.", [["D", "Caixa", 3000], ["C", "Receita de Serviços", 3000]]],
          ["Pagamento a fornecedores pelo banco: 2.000.", [["D", "Fornecedores", 2000], ["C", "Bancos", 2000]]],
          ["Compra de mercadorias a prazo: 4.000.", [["D", "Mercadorias", 4000], ["C", "Fornecedores", 4000]]],
          ["Pagamento do aluguel em dinheiro: 1.500.", [["D", "Despesa com Aluguel", 1500], ["C", "Caixa", 1500]]],
          ["Depósito do caixa no banco: 2.500.", [["D", "Bancos", 2500], ["C", "Caixa", 2500]]]
        ] },
      { curto: "Exemplo 3 · dia seguinte", titulo: "Exemplo 3 · O dia seguinte (o saldo atual vira saldo anterior)",
        enunciado: "Continuação do Exemplo 2: o **saldo atual de ontem é o saldo anterior de hoje**. Repare que receitas e despesas continuam acumulando até o fim do período.",
        contas: [["Caixa", "A", 9000, 0], ["Bancos", "A", 5500, 0], ["Mercadorias", "A", 12000, 0], ["Móveis e Utensílios", "A", 7000, 0], ["Computadores", "A"], ["Fornecedores", "P", 0, 8000], ["Capital Social", "PL", 0, 24000], ["Receita de Serviços", "R", 0, 3000], ["Despesa com Aluguel", "D", 1500, 0], ["Despesa com Salários", "D"]],
        fatos: [
          ["Pagamento a fornecedores pelo banco: 5.000.", [["D", "Fornecedores", 5000], ["C", "Bancos", 5000]]],
          ["Prestação de serviço recebida em dinheiro: 2.000.", [["D", "Caixa", 2000], ["C", "Receita de Serviços", 2000]]],
          ["Pagamento de salários em dinheiro: 1.800.", [["D", "Despesa com Salários", 1800], ["C", "Caixa", 1800]]],
          ["Compra de um computador à vista, em dinheiro: 3.000.", [["D", "Computadores", 3000], ["C", "Caixa", 3000]]],
          ["Os sócios aumentam o capital com depósito no banco: 6.000.", [["D", "Bancos", 6000], ["C", "Capital Social", 6000]]]
        ] }
    ],
    atencao: [
      "Use **“Esconder respostas e treinar”** em cada exemplo: faça no papel e depois compare.",
      "Conta que **não teve movimento** no dia: o saldo atual é **igual** ao anterior.",
      "Conta que **não existia** ontem (ex.: despesa nova): saldo anterior “—”, e o saldo atual sai só do movimento.",
      "Nunca coloque saldo atual dos **dois lados** na mesma linha: ou é devedor, ou é credor (ou zero).",
      "Os **totais** do movimento sempre batem entre si, porque cada fato tem débito = crédito.",
      "No balanço, **não** coloque receitas nem despesas: coloque o **lucro** dentro do PL."
    ],
    flash: [
      ["Quais são as colunas do balancete da prova?", "Contas · Saldo anterior (Devedor | Credor) · Movimento do dia (Débito | Crédito) · Saldo atual (Devedor | Credor)."],
      ["Como calcular o saldo atual de uma conta?", "Lado devedor = anterior D + débitos. Lado credor = anterior C + créditos. O maior lado ganha a diferença."],
      ["Caixa: anterior D 10.000, débitos 3.000, créditos 4.000. Saldo atual?", "Devedor de 9.000 (13.000 − 4.000)."],
      ["Fornecedores: anterior C 6.000, débitos 2.000, créditos 4.000. Saldo atual?", "Credor de 8.000 (10.000 − 2.000)."],
      ["Uma conta sem movimento no dia fica com qual saldo atual?", "O mesmo saldo anterior."],
      ["O saldo atual de hoje vira o quê amanhã?", "O saldo anterior do dia seguinte."],
      ["O que conferir nos totais?", "Três pares: anterior D = C, movimento D = C, atual D = C."],
      ["Receitas e despesas vão para o balanço?", "Não. Só o resultado (lucro ou prejuízo), dentro do PL."]
    ],
    quiz: [
      { q: "No balancete, a conta Caixa tinha saldo anterior devedor de 10.000. No dia teve débitos de 3.000 e créditos de 4.000. O saldo atual é:", o: ["Devedor de 9.000", "Credor de 9.000", "Devedor de 17.000", "Devedor de 11.000", "Credor de 1.000"], c: 0, e: "Lado devedor: 10.000 + 3.000 = 13.000. Lado credor: 4.000. Saldo **devedor de 9.000**." },
      { q: "Fornecedores tinha saldo anterior credor de 6.000. No dia, débitos de 2.000 e créditos de 4.000. O saldo atual é:", o: ["Credor de 8.000", "Devedor de 8.000", "Credor de 12.000", "Credor de 4.000", "Devedor de 2.000"], c: 0, e: "Lado credor: 6.000 + 4.000 = 10.000. Lado devedor: 2.000. Saldo **credor de 8.000**." },
      { q: "Uma conta não teve nenhum débito nem crédito no dia. O saldo atual dela será:", o: ["Igual ao saldo anterior", "Zero", "O dobro do saldo anterior", "Sempre devedor", "Não aparece no balancete"], c: 0, e: "Sem movimento, nada muda: saldo atual = saldo anterior." },
      { q: "Sobre o balancete com saldo anterior, movimento e saldo atual, assinale a **INCORRETA**:", o: ["O total do movimento devedor é igual ao total do movimento credor.", "O saldo atual de um dia é o saldo anterior do dia seguinte.", "Uma mesma conta pode ter saldo atual devedor e credor ao mesmo tempo.", "Conta nova no dia aparece sem saldo anterior.", "O total do saldo atual devedor é igual ao total credor."], c: 2, e: "Cada conta termina com saldo **ou** devedor **ou** credor (ou zero), nunca os dois." },
      { q: "No fim do dia: Receita de Serviços com saldo credor de 5.000; Despesa com Aluguel devedor de 1.500; Despesa com Salários devedor de 1.800. Capital Social credor de 30.000. O PL no balanço será:", o: ["31.700", "30.000", "35.000", "26.700", "28.300"], c: 0, e: "Lucro = 5.000 − 3.300 = 1.700. PL = 30.000 + 1.700 = **31.700**." }
    ]
  };

  /* ---------- reforço dos temas existentes ---------- */
  var byId = {}; M.temas.forEach(function (t) { byId[t.id] = t; });
  var c1 = byId["c1"];
  if (c1) {
    c1.num = 2; c1.titulo = "Patrimônio e situações patrimoniais";
    c1.sub = "Bens, direitos, obrigações, equação e situação líquida";
    c1.extra = { titulo: "Situações patrimoniais (cai muito)", itens: [
      "**A > P → PL positivo** (situação líquida positiva / superavitária). Situação normal.",
      "**A = P → PL nulo** (situação líquida nula). Bens e direitos só cobrem as dívidas.",
      "**A < P → PL negativo = passivo a descoberto** (situação deficitária).",
      "**P = 0 → PL = A** (inexistência de dívidas): a situação mais favorável.",
      "Aspecto **qualitativo** = nome dos elementos (caixa, veículos…). Aspecto **quantitativo** = valor em moeda.",
      "Bens: **de uso** (veículos, móveis), **de venda** (mercadorias), **de renda** (imóvel alugado a terceiros); **tangíveis** (físicos) e **intangíveis** (marcas, softwares)."
    ] };
    c1.mente = { centro: "Patrimônio", ramos: [
      ["Ativo · positivo", ["Bens: uso, venda, renda", "Direitos a receber"]],
      ["Passivo · negativo", ["Obrigações a pagar"]],
      ["Situação líquida", ["A > P · positiva", "A = P · nula", "A < P · passivo a descoberto", "P = 0 · PL = A"]]
    ] };
  }
  var c2 = byId["c2"];
  if (c2) { c2.num = 5; c2.mente = { centro: "Partidas dobradas", ramos: [
    ["Regra", ["Todo débito tem crédito de igual valor", "Luca Pacioli · 1494"]],
    ["Fórmulas", ["1ª · 1 D e 1 C", "2ª · 1 D e vários C", "3ª · vários D e 1 C", "4ª · vários D e vários C"]],
    ["Elementos", ["Local e data", "Conta debitada", "Conta creditada", "Histórico", "Valor"]]
  ] }; }
  var ren = { c3: 9, c4: 10, c5: 12, c6: 13 };
  M.temas.forEach(function (t) { if (ren[t.id]) t.num = ren[t.id]; });

  M.temas = [prova, conceito, origens, contas, fatos, livros, regimes, balm].concat(M.temas);
  /* distribui as questões estilo prova em cada tema (o Quiz da matéria junta todas) */
  M.temas.forEach(function (t) { t.quiz = (t.quiz || []).concat(nos(t.id)); });
  M.temas.sort(function (a, b) { return a.num - b.num; });

  M.mapa = {
    titulo: "Última questão da prova: montar o razonete (sempre nesta ordem)",
    passos: [
      ["1 · Fato", "Quais contas mudaram? Aumentaram ou diminuíram?"],
      ["2 · Lançamento", "D (para onde foi) / C (de onde veio). Débitos = créditos."],
      ["3 · Razonetes", "Um T por conta: débito à esquerda, crédito à direita. Numere cada valor."],
      ["4 · Saldos", "Some cada lado; o maior lado define o saldo (devedor ou credor)."],
      ["5 · Balancete", "Saldo anterior · movimento do dia · saldo atual. Os três pares fecham (veja o Tema 11)."],
      ["6 · Balanço", "Ativo de um lado; Passivo + PL do outro. Os totais batem."]
    ]
  };
})();
