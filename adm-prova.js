/* =========================================================
   ADMINISTRAÇÃO — complemento para a prova
   - 33 questões da prova (quiz + flashcards)
   - Temas novos: Taylor/Fayol, Weber, Planejamento e ferramentas
   - Mapas mentais de todos os temas
   Este arquivo roda depois de administracao.js e completa a matéria.
   ========================================================= */
(function () {
  var adm = (window.MATERIAS || []).filter(function (m) { return m.id === "adm"; })[0];
  if (!adm) return;

  adm.descricao = "Teorias da Administração para a prova: da Administração Científica à Contingencial, funções, planejamento, SWOT e 5W2H.";

  adm.grupos = [
    { id: "a0", nome: "Prova · as 33 questões que vão cair" },
    { id: "ac", nome: "Abordagem clássica · Taylor, Fayol e Weber" },
    { id: "a1", nome: "Relações Humanas e Comportamental" },
    { id: "a2", nome: "Teoria Sistêmica e Contingencial" },
    { id: "a3", nome: "Funções, planejamento, habilidades e competências" }
  ];

  adm.mapa = {
    titulo: "Linha do tempo das teorias (com a ênfase de cada uma)",
    passos: [
      ["Científica · 1903–1911", "Taylor: ênfase nas **tarefas**. Eficiência, tempos e movimentos, padronização."],
      ["Clássica · 1916", "Fayol: ênfase na **estrutura**. Funções administrativas e 14 princípios."],
      ["Relações Humanas · 1930", "Mayo e Hawthorne: ênfase nas **pessoas** e nos grupos."],
      ["Burocracia · 1940", "Weber: regras, formalização, hierarquia, impessoalidade e racionalidade."],
      ["Comportamental · 1950–60", "Maslow, Herzberg, McGregor: motivação, liderança e comportamento."],
      ["Sistêmica e Contingencial · 1960–70", "A empresa como sistema aberto; tudo depende do ambiente."]
    ]
  };

  /* ---------------- 33 questões da prova ---------------- */
  var P = [
    ["Rodada 1", "O que é Administração?", ["Uma atividade voltada exclusivamente para a fiscalização de funcionários.", "Um processo de planejar, organizar, dirigir e controlar recursos para alcançar objetivos.", "Uma atividade que existe somente em empresas privadas."], 1, "Administrar é usar o PODC (planejar, organizar, dirigir e controlar) para atingir objetivos — em qualquer organização, pública ou privada.", "a-func"],
    ["Rodada 1", "Qual é o principal foco da Administração Científica, desenvolvida por Frederick Taylor?", ["A valorização dos grupos informais.", "A adaptação da empresa ao ambiente externo.", "A eficiência das tarefas e da produtividade."], 2, "Taylor tinha ênfase nas tarefas: estudo de tempos e movimentos para aumentar a eficiência.", "a-cient"],
    ["Rodada 1", "Henri Fayol ficou conhecido por desenvolver:", ["A Teoria Clássica da Administração.", "A Teoria das Relações Humanas.", "A Teoria Contingencial."], 0, "Fayol criou a Teoria Clássica, com ênfase na estrutura e nas funções administrativas.", "a-cient"],
    ["Rodada 1", "Qual é a função administrativa responsável por definir objetivos e estabelecer ações para alcançá-los?", ["Controle.", "Planejamento.", "Direção."], 1, "Planejar = definir objetivos e o caminho para chegar até eles.", "a-func"],
    ["Rodada 1", "Na Teoria das Relações Humanas, qual aspecto ganhou maior destaque?", ["A importância das pessoas, dos relacionamentos e dos grupos sociais.", "A padronização exclusiva das tarefas.", "A eliminação dos relacionamentos informais."], 0, "Relações Humanas = ênfase nas pessoas, no clima e nos grupos informais.", "a-rh"],
    ["Rodada 1", "Quem foi um dos principais nomes associados à Teoria das Relações Humanas?", ["Frederick Taylor.", "Max Weber.", "Elton Mayo."], 2, "Elton Mayo conduziu a Experiência de Hawthorne. Taylor é da Científica; Weber, da Burocracia.", "a-rh"],
    ["Rodada 1", "A Teoria Comportamental da Administração está relacionada principalmente a:", ["Motivação, liderança e comportamento das pessoas.", "Apenas regras e procedimentos burocráticos.", "Exclusivamente à produção industrial."], 0, "A Comportamental estuda motivação (Maslow, Herzberg), liderança (McGregor) e decisão (Simon).", "a-comp"],
    ["Rodada 1", "A Teoria Sistêmica considera a organização:", ["Um conjunto de departamentos que não se relacionam.", "Um sistema que interage com o ambiente e possui partes interdependentes.", "Uma estrutura que deve ignorar os fatores externos."], 1, "Sistema aberto: partes interdependentes que trocam com o ambiente (entradas, processamento, saídas, feedback).", "a-sis"],
    ["Rodada 1", "A Teoria Contingencial defende que:", ["Existe uma única maneira correta de administrar todas as organizações.", "Todas as empresas devem utilizar a mesma estrutura.", "A administração deve se adaptar às circunstâncias e às condições de cada organização."], 2, "Contingencial = “depende”: não existe uma única melhor forma de administrar.", "a-cont"],
    ["Rodada 1", "Quais são as quatro funções administrativas trabalhadas no processo de administrar?", ["Planejar, organizar, dirigir e controlar.", "Produzir, vender, comprar e contratar.", "Motivar, punir, demitir e fiscalizar."], 0, "PODC: Planejar, Organizar, Dirigir e Controlar.", "a-func"],
    ["Rodada 2", "Na Teoria Clássica de Fayol, a Administração busca organizar a estrutura da empresa e orientar o trabalho administrativo. Essa teoria está mais relacionada:", ["À análise exclusiva dos sentimentos dos trabalhadores.", "À organização, às funções administrativas e à estrutura organizacional.", "À eliminação das hierarquias organizacionais."], 1, "Fayol: ênfase na estrutura, nas funções administrativas e nos princípios gerais.", "a-cient"],
    ["Rodada 2", "A Teoria da Burocracia, associada a Max Weber, destaca:", ["A ausência de regras e procedimentos.", "A liberdade total de decisão de todos os funcionários, sem hierarquia.", "Regras, formalização, hierarquia e racionalidade na organização."], 2, "Burocracia = regras escritas, formalização, hierarquia, impessoalidade e racionalidade.", "a-buro"],
    ["Rodada 2", "Uma empresa percebe que seus funcionários estão desmotivados devido à falta de reconhecimento, comunicação e integração entre as equipes. Qual abordagem ajuda a compreender melhor esse cenário?", ["Teoria das Relações Humanas.", "Administração Científica.", "Teoria Burocrática."], 0, "Reconhecimento, comunicação e integração dos grupos são o centro das Relações Humanas.", "a-rh"],
    ["Rodada 2", "De acordo com a Teoria de Maslow, as necessidades humanas:", ["São exclusivamente financeiras.", "Podem ser organizadas em diferentes níveis de necessidades.", "Não influenciam o comportamento das pessoas."], 1, "Pirâmide em 5 níveis: fisiológicas, segurança, sociais, estima e autorrealização.", "a-maslow"],
    ["Rodada 2", "Na Teoria dos Dois Fatores de Herzberg, salário, condições de trabalho e segurança são exemplos de:", ["Fatores motivacionais exclusivamente ligados à realização.", "Fatores relacionados à autorrealização.", "Fatores higiênicos, que ajudam a evitar a insatisfação."], 2, "Higiênicos (extrínsecos) evitam a insatisfação, mas não motivam sozinhos.", "a-herz"],
    ["Rodada 2", "Na Teoria de McGregor, a Teoria Y apresenta uma visão dos trabalhadores que considera:", ["As pessoas podem assumir responsabilidades, participar e se autodirigir, dependendo das condições.", "Os trabalhadores precisam ser constantemente controlados porque evitam responsabilidades.", "Os funcionários não possuem capacidade de contribuir para decisões."], 0, "Teoria Y = visão positiva: autodireção e responsabilidade. A alternativa B descreve a Teoria X.", "a-xy"],
    ["Rodada 2", "Uma organização analisa seus pontos fortes, fraquezas, oportunidades e ameaças antes de definir seu planejamento estratégico. Qual ferramenta está sendo utilizada?", ["5W2H.", "SWOT ou FOFA.", "Organograma."], 1, "SWOT (Strengths, Weaknesses, Opportunities, Threats) = FOFA (Forças, Oportunidades, Fraquezas, Ameaças).", "a-plan"],
    ["Rodada 2", "No planejamento estratégico, a missão de uma organização representa:", ["A quantidade de funcionários que a empresa possui.", "O conjunto de normas para punição dos funcionários.", "O propósito e a razão de existir da organização."], 2, "Missão = razão de existir (hoje). Visão = onde quer chegar. Valores = princípios.", "a-plan"],
    ["Rodada 2", "Uma empresa decide investir em treinamento de funcionários para melhorar o atendimento, estabelecendo responsáveis, prazos, métodos e custos. Qual ferramenta pode ajudar a estruturar essas ações?", ["5W2H.", "SWOT.", "Organograma."], 0, "5W2H monta o plano de ação: o quê, por quê, quem, onde, quando, como e quanto custa.", "a-plan"],
    ["Rodada 2", "Uma empresa deseja ampliar sua atuação no mercado nos próximos cinco anos, estabelecendo objetivos que impactarão toda a organização. Esse planejamento é:", ["Operacional.", "Estratégico.", "Individual."], 1, "Longo prazo + empresa toda + alta direção = estratégico.", "a-plan"],
    ["Rodada 3", "Uma fábrica percebe que seus funcionários executam tarefas repetitivas, sem padronização, e que a produtividade varia muito entre os trabalhadores. A direção decide estudar os métodos de trabalho, padronizar procedimentos e buscar a melhor maneira de executar cada tarefa. Essa iniciativa está associada:", ["À Teoria das Relações Humanas, que prioriza os grupos informais.", "À Teoria Contingencial, que considera exclusivamente o ambiente externo.", "À Administração Científica, que busca eficiência por meio do estudo e da padronização das tarefas."], 2, "Estudar métodos e achar “a melhor maneira” (the one best way) é Taylor.", "a-cient"],
    ["Rodada 3", "Uma organização apresenta departamentos que trabalham de forma isolada, dificultando a comunicação e o alcance dos objetivos. A perspectiva sistêmica sugere que:", ["Os setores devem ser compreendidos como partes interdependentes, que precisam atuar de forma integrada.", "Cada departamento deve estabelecer objetivos sem considerar os demais.", "A organização deve eliminar toda interação com o ambiente externo."], 0, "Sistêmica: as partes são interdependentes e o todo é maior que a soma (sinergia).", "a-sis"],
    ["Rodada 3", "Uma empresa atua em um mercado que sofre mudanças constantes. Para enfrentar essas transformações, ela modifica sua estrutura, seus processos e seu estilo de gestão conforme as exigências do ambiente. Essa decisão está fundamentada:", ["Na Teoria Burocrática, que defende a rigidez como principal solução.", "Na Teoria Contingencial, que considera a necessidade de adaptação às condições e situações.", "Na Administração Científica, que determina uma estrutura universal."], 1, "Adaptar estrutura e gestão ao ambiente = Contingencial (ambiente dinâmico → estrutura orgânica).", "a-cont"],
    ["Rodada 3", "Uma empresa possui funcionários com boas condições de trabalho, salários adequados e estabilidade, mas eles continuam sem entusiasmo, iniciativa ou interesse em crescimento profissional. Considerando a Teoria dos Dois Fatores de Herzberg, qual alternativa apresenta uma possibilidade de intervenção?", ["Retirar benefícios para aumentar a competição entre os funcionários.", "Aumentar exclusivamente o controle sobre as atividades.", "Investir em reconhecimento, realização, responsabilidade e oportunidades de crescimento."], 2, "Os higiênicos já estão bons (não há insatisfação), mas falta motivação → investir nos fatores motivacionais.", "a-herz"],
    ["Rodada 3", "Uma organização pretende realizar uma mudança, mas seu gestor acredita que os funcionários são capazes de contribuir, assumir responsabilidades e participar das decisões. Ele promove autonomia e participação da equipe. Essa postura está relacionada:", ["À Teoria Y, de McGregor.", "À Teoria X, de McGregor.", "À Teoria Burocrática de Weber."], 0, "Confiança, autonomia e participação = Teoria Y.", "a-xy"],
    ["Rodada 3", "Uma empresa identifica, em sua análise SWOT, que possui uma equipe qualificada e uma marca reconhecida, mas enfrenta a entrada de novos concorrentes no mercado. A equipe qualificada e a marca reconhecida são classificadas como:", ["Ameaças externas.", "Forças internas.", "Oportunidades externas."], 1, "Equipe e marca são da própria empresa e positivas → Forças (internas). Novos concorrentes seriam Ameaça (externa).", "a-plan"],
    ["Rodada 3", "Uma empresa estabeleceu como objetivo reduzir o desperdício de materiais em 20%. Para isso, definiu o que será feito, por que será feito, quem será responsável, onde será realizado, quando ocorrerá, como será executado e quanto custará. Esse planejamento demonstra a aplicação:", ["Da Teoria das Relações Humanas.", "Da análise exclusiva do ambiente externo.", "Da ferramenta 5W2H, utilizada para estruturar planos de ação."], 2, "O quê, por quê, quem, onde, quando, como e quanto = os 7 itens do 5W2H.", "a-plan"],
    ["Rodada 3", "Uma organização está elaborando um plano para os próximos cinco anos. A alta direção define os objetivos gerais e as estratégias que afetarão toda a empresa. Em seguida, os departamentos estabelecem ações específicas para contribuir com esses objetivos. Nesse contexto:", ["O planejamento estratégico orienta a organização como um todo, enquanto o planejamento tático detalha ações para áreas ou departamentos.", "O planejamento operacional substitui o planejamento estratégico.", "O planejamento tático é responsável exclusivamente por decisões individuais dos funcionários."], 0, "Estratégico = empresa toda (alta direção). Tático = departamentos (gerência). Operacional = tarefas do dia a dia.", "a-plan"],
    ["Rodada 3", "Um administrador precisa resolver um problema que envolve negociação entre departamentos, comunicação com funcionários, análise de dados e tomada de decisões. Para desempenhar essa função adequadamente, ele deve combinar:", ["Apenas habilidades técnicas, pois os relacionamentos não interferem na gestão.", "Habilidades humanas, conceituais e técnicas, conforme as demandas da função e do contexto.", "Apenas habilidades conceituais, sem necessidade de interação com as pessoas."], 1, "Katz: técnica, humana e conceitual se combinam conforme o nível e a situação.", "a-hab"],
    ["Rodada 3", "Uma empresa enfrenta dificuldades porque suas decisões não consideram as mudanças econômicas, tecnológicas e sociais. Além disso, seus setores não compartilham informações e trabalham de maneira desconectada. Considerando as abordagens Sistêmica e Contingencial, a melhor interpretação é:", ["A empresa deve concentrar-se apenas na padronização das tarefas, sem considerar o ambiente.", "A organização deve ignorar as interdependências entre departamentos para acelerar as decisões.", "A organização deve compreender as interdependências entre suas partes, relacionar-se com o ambiente externo e adaptar suas decisões às circunstâncias."], 2, "Sistêmica (interdependência + ambiente) somada à Contingencial (adaptar às circunstâncias).", "a-cont"],
    ["Desempate", "Um administrador percebe que o setor de vendas está prometendo prazos que a logística não consegue cumprir. Isso provoca reclamações dos clientes. Qual abordagem ajuda a compreender melhor esse problema?", ["Teoria Sistêmica.", "Administração Científica.", "Teoria Burocrática."], 0, "Vendas e logística são partes interdependentes: o problema de uma afeta o todo → Sistêmica.", "a-sis"],
    ["Desempate", "Uma empresa acredita que todos os funcionários devem ser constantemente supervisionados, pois não gostam de trabalhar e evitam responsabilidades. Essa visão corresponde a:", ["Teoria Y de McGregor.", "Teoria X de McGregor.", "Teoria Sistêmica."], 1, "Visão negativa + controle constante = Teoria X.", "a-xy"],
    ["Desempate", "Um gestor estabelece metas, distribui tarefas, acompanha os resultados e corrige falhas. Esse processo representa:", ["Exclusivamente a função de contratação.", "Exclusivamente a função de motivação.", "A aplicação das funções administrativas."], 2, "Metas (planejar), distribuir tarefas (organizar), acompanhar (dirigir) e corrigir (controlar) = PODC.", "a-func"]
  ];

  var prova = {
    id: "a-prova", num: 0, grupo: "a0",
    titulo: "Questões da prova",
    sub: "As 33 questões (3 rodadas + desempate), com gabarito comentado",
    frase: "Estas são as questões que vão cair. Faça o **teste abaixo** até acertar todas, revise os **flashcards** e, quando errar, abra o tema indicado no gabarito.",
    tabela: {
      titulo: "Gabarito rápido",
      cols: ["Rodada", "Questões e respostas"],
      rows: [
        ["Rodada 1 (1 ponto)", "1 B · 2 C · 3 A · 4 B · 5 A · 6 C · 7 A · 8 B · 9 C · 10 A"],
        ["Rodada 2 (2 pontos)", "11 B · 12 C · 13 A · 14 B · 15 C · 16 A · 17 B · 18 C · 19 A · 20 B"],
        ["Rodada 3 (3 pontos)", "21 C · 22 A · 23 B · 24 C · 25 A · 26 B · 27 C · 28 A · 29 B · 30 C"],
        ["Desempate (5 pontos)", "1 A · 2 B · 3 C"]
      ]
    },
    atencao: [
      "Repare no padrão: a alternativa certa quase sempre é a mais **equilibrada**. As erradas usam palavras extremas como “exclusivamente”, “apenas”, “ignorar”, “eliminar toda”.",
      "**Taylor** = tarefas e eficiência · **Fayol** = estrutura e funções · **Weber** = regras e hierarquia · **Mayo** = pessoas e grupos.",
      "**Herzberg:** salário e condições = higiênicos (evitam insatisfação); reconhecimento e crescimento = motivacionais.",
      "**SWOT:** Forças e Fraquezas são **internas**; Oportunidades e Ameaças são **externas**.",
      "**5W2H** = plano de ação (o quê, por quê, quem, onde, quando, como, quanto custa)."
    ],
    flash: P.map(function (p, i) { var n = i < 30 ? "Questão " + (i + 1) : "Desempate " + (i - 29); return [n + ": " + p[1], "ABC"[p[3]] + ") " + p[2][p[3]] + "\n\n" + p[4]]; }),
    quiz: P.map(function (p, i) { return { q: (i < 30 ? "Questão " + (i + 1) : "Desempate " + (i - 29)) + " · " + p[1], o: p[2], c: p[3], e: p[4], ref: p[5] }; })
  };

  /* ---------------- temas novos ---------------- */
  var cient = {
    id: "a-cient", num: 1, grupo: "ac",
    titulo: "Administração Científica e Teoria Clássica",
    sub: "Taylor (tarefas) e Fayol (estrutura)",
    frase: "As primeiras teorias buscavam **eficiência**: **Taylor** olhou para as **tarefas** do operário; **Fayol** olhou para a **estrutura** e as **funções** da empresa.",
    resumo: [
      "**Frederick Taylor** (EUA, engenheiro) publicou “Princípios de Administração Científica” em **1911**. Estudou cada tarefa com **tempos e movimentos** para achar “a melhor maneira” de fazer (the one best way), padronizar e pagar incentivos por produção. Visão do **homem econômico**: motivado por dinheiro.",
      "**Henri Fayol** (França, engenheiro e diretor de mineradora) publicou “Administração Industrial e Geral” em **1916**. Criou a **Teoria Clássica**, com ênfase na **estrutura**, definiu as **funções administrativas** (prever, organizar, comandar, coordenar e controlar — base do PODC) e **14 princípios** de administração."
    ],
    funcoes: [
      ["Estudo de tempos e movimentos (Taylor)", "Cronometrar e decompor cada tarefa para eliminar movimentos inúteis."],
      ["Padronização (Taylor)", "Métodos, ferramentas e procedimentos iguais para todos: a melhor maneira de executar."],
      ["Seleção e treinamento científicos (Taylor)", "Escolher a pessoa certa para cada tarefa e treiná-la no método padrão."],
      ["Incentivo salarial (Taylor)", "Prêmio por produção: quem produz mais ganha mais."],
      ["Funções administrativas (Fayol)", "Prever, organizar, comandar, coordenar e controlar (POCCC) — hoje resumidas no PODC."],
      ["14 princípios (Fayol)", "Regras gerais como unidade de comando, hierarquia, disciplina, divisão do trabalho e equidade."]
    ],
    tabela: {
      titulo: "Taylor × Fayol",
      cols: ["", "Taylor — Administração Científica", "Fayol — Teoria Clássica"],
      rows: [
        ["Ênfase", "**Tarefas**", "**Estrutura** organizacional"],
        ["Abordagem", "De baixo para cima (do operário à gerência)", "De cima para baixo (da direção aos departamentos)"],
        ["Foco", "Eficiência e produtividade no chão de fábrica", "Organização da empresa como um todo"],
        ["Obra", "Princípios de Administração Científica (1911)", "Administração Industrial e Geral (1916)"],
        ["Visão do homem", "Homem econômico", "Homem econômico"]
      ]
    },
    conceitos: [
      ["ORT", "Organização Racional do Trabalho: o conjunto de técnicas de Taylor (tempos e movimentos, padronização, incentivos)."],
      ["The one best way", "“A melhor maneira” de executar cada tarefa, descoberta pelo estudo científico."],
      ["Homem econômico", "Ideia de que o trabalhador é motivado só por dinheiro."],
      ["6 funções da empresa (Fayol)", "Técnicas, comerciais, financeiras, de segurança, contábeis e administrativas."],
      ["Unidade de comando", "Cada funcionário recebe ordens de um só chefe (princípio de Fayol)."],
      ["Cadeia escalar", "Linha de autoridade do topo à base da hierarquia (princípio de Fayol)."]
    ],
    exemplo: {
      titulo: "Na prática",
      texto: "Uma linha de montagem que cronometra cada etapa e treina todos para fazer igual aplica Taylor. Um organograma com departamentos, chefias e linha de comando clara aplica Fayol."
    },
    atencao: [
      "**Taylor = tarefas** e eficiência. **Fayol = estrutura** e funções administrativas.",
      "Fayol é o criador da **Teoria Clássica**; Taylor, da **Administração Científica**.",
      "As duas veem o trabalhador como **homem econômico** — e por isso foram criticadas pela Teoria das Relações Humanas."
    ],
    flash: [
      ["Ênfase da Administração Científica (Taylor)", "Tarefas: eficiência e produtividade."],
      ["Ênfase da Teoria Clássica (Fayol)", "Estrutura organizacional e funções administrativas."],
      ["Funções administrativas de Fayol", "Prever, organizar, comandar, coordenar e controlar (POCCC)."],
      ["O que é o estudo de tempos e movimentos?", "Técnica de Taylor que cronometra e decompõe tarefas para achar a melhor maneira de executá-las."],
      ["Homem econômico", "Visão de que o trabalhador é motivado apenas pelo salário."]
    ],
    quiz: [
      { q: "Padronizar métodos e buscar “a melhor maneira” de executar cada tarefa é característica de:", o: ["Teoria Clássica (Fayol)", "Administração Científica (Taylor)", "Relações Humanas (Mayo)"], c: 1, e: "Taylor: the one best way." },
      { q: "A ênfase na estrutura organizacional e nas funções administrativas pertence a:", o: ["Fayol", "Taylor", "Herzberg"], c: 0, e: "Fayol, Teoria Clássica." },
      { q: "“Cada funcionário recebe ordens de apenas um chefe” é o princípio de:", o: ["Cadeia escalar", "Unidade de comando", "Equidade"], c: 1, e: "Unidade de comando (Fayol)." }
    ],
    mente: { centro: "Abordagem clássica", ramos: [
      ["Taylor · Científica", ["Ênfase nas tarefas", "Tempos e movimentos", "Padronização", "Incentivo salarial"]],
      ["Fayol · Clássica", ["Ênfase na estrutura", "POCCC", "14 princípios", "Unidade de comando"]],
      ["Em comum", ["Busca de eficiência", "Homem econômico", "Visão mecanicista"]]
    ] }
  };

  var buro = {
    id: "a-buro", num: 2, grupo: "ac",
    titulo: "Teoria da Burocracia",
    sub: "Max Weber: regras, hierarquia e racionalidade",
    frase: "Para **Max Weber**, a burocracia é a organização mais **racional e eficiente**: funciona por **regras escritas, formalização, hierarquia e impessoalidade**.",
    resumo: [
      "**Max Weber** (sociólogo alemão) estudou como a autoridade se legitima nas organizações. Suas ideias entraram na Administração por volta de **1940**. No sentido de Weber, “burocracia” **não é sinônimo de lentidão**: é um modelo racional, previsível e profissional.",
      "Robert **Merton** depois apontou as **disfunções**: quando as regras viram um fim em si mesmas, surgem excesso de papelada, rigidez e resistência a mudanças."
    ],
    funcoes: [
      ["Caráter legal das normas", "Regras escritas e formais definem como a organização funciona."],
      ["Formalização das comunicações", "Tudo é registrado por escrito (documentos, formulários)."],
      ["Divisão do trabalho racional", "Cada cargo tem atribuições definidas."],
      ["Impessoalidade", "As pessoas são tratadas pelo cargo, não por quem são."],
      ["Hierarquia de autoridade", "Cada cargo inferior fica sob supervisão de um superior."],
      ["Competência técnica e meritocracia", "Escolha e promoção por mérito e qualificação, não por favor."],
      ["Rotinas padronizadas e previsibilidade", "Procedimentos fixos tornam o funcionamento previsível."]
    ],
    conceitos: [
      ["Autoridade tradicional", "Legitimada pelos costumes e pela tradição (ex.: herança familiar)."],
      ["Autoridade carismática", "Legitimada pelas qualidades pessoais do líder."],
      ["Autoridade racional-legal", "Legitimada pelas normas e leis — a base da burocracia."],
      ["Disfunções (Merton)", "Excesso de formalismo e papelório, apego às regras, resistência a mudanças, despersonalização, dificuldade no atendimento."]
    ],
    exemplo: {
      titulo: "Na prática",
      texto: "Um órgão público com concurso (mérito), cargos com atribuições descritas em lei, processos protocolados e hierarquia definida segue o modelo burocrático. Quando um pedido simples exige cinco carimbos, aparece a disfunção."
    },
    atencao: [
      "Weber = **regras, formalização, hierarquia, impessoalidade e racionalidade**.",
      "Burocracia de Weber **não é** sinônimo de lentidão; a lentidão é uma **disfunção** (Merton).",
      "A Burocracia é **rígida**: nas questões, ela costuma ser a alternativa errada quando o ambiente exige adaptação."
    ],
    flash: [
      ["Quem é o autor da Teoria da Burocracia?", "Max Weber."],
      ["Características da burocracia", "Normas escritas, formalização, hierarquia, impessoalidade, competência técnica e racionalidade."],
      ["Os 3 tipos de autoridade de Weber", "Tradicional, carismática e racional-legal."],
      ["O que são as disfunções da burocracia?", "Efeitos negativos do excesso de regras: papelório, rigidez, resistência a mudanças (Merton)."]
    ],
    quiz: [
      { q: "Tratar as pessoas pelo cargo que ocupam, e não por quem são, é a característica burocrática de:", o: ["Impessoalidade", "Meritocracia", "Carisma"], c: 0, e: "Impessoalidade." },
      { q: "A autoridade que se baseia em normas e leis é a:", o: ["Tradicional", "Carismática", "Racional-legal"], c: 2, e: "Racional-legal: base da burocracia." },
      { q: "Excesso de papelada e resistência a mudanças são:", o: ["Princípios de Fayol", "Disfunções da burocracia", "Fatores motivacionais"], c: 1, e: "Disfunções apontadas por Merton." }
    ],
    mente: { centro: "Burocracia · Weber", ramos: [
      ["Características", ["Normas escritas", "Formalização", "Hierarquia", "Impessoalidade", "Meritocracia"]],
      ["Tipos de autoridade", ["Tradicional", "Carismática", "Racional-legal"]],
      ["Disfunções (Merton)", ["Excesso de papelório", "Rigidez", "Resistência a mudanças"]]
    ] }
  };

  var plan = {
    id: "a-plan", num: 12, grupo: "a3",
    titulo: "Planejamento e ferramentas de gestão",
    sub: "Níveis de planejamento, missão/visão/valores, SWOT e 5W2H",
    frase: "Planejar é decidir **hoje** o que fazer para chegar ao futuro desejado. A empresa planeja em **3 níveis** e usa ferramentas como **SWOT** (diagnóstico) e **5W2H** (plano de ação).",
    tabela: {
      titulo: "Os 3 níveis de planejamento",
      cols: ["Nível", "Quem faz", "Alcance", "Prazo", "Exemplo"],
      rows: [
        ["**Estratégico**", "Alta direção", "Empresa toda", "Longo (3 a 5+ anos)", "Ampliar a atuação no mercado nos próximos 5 anos"],
        ["**Tático**", "Gerentes", "Um departamento ou área", "Médio (1 a 3 anos)", "Plano de marketing para apoiar a expansão"],
        ["**Operacional**", "Supervisores", "Tarefas e rotinas", "Curto (dias a meses)", "Escala de atendimento da semana"]
      ]
    },
    conceitos: [
      ["Missão", "**Propósito e razão de existir** da organização: o que ela faz, para quem e por quê (presente)."],
      ["Visão", "Onde a empresa **quer chegar** no futuro."],
      ["Valores", "**Princípios** que guiam o comportamento da organização (ética, respeito, inovação…)."],
      ["SWOT / FOFA", "Diagnóstico: **Forças** e **Fraquezas** (internas) + **Oportunidades** e **Ameaças** (externas)."],
      ["5W2H", "Plano de ação: **What** (o quê), **Why** (por quê), **Who** (quem), **Where** (onde), **When** (quando), **How** (como), **How much** (quanto custa)."],
      ["Organograma", "Desenho da **estrutura**: departamentos, cargos e hierarquia. Não é ferramenta de planejamento."]
    ],
    extra: {
      titulo: "SWOT: como classificar sem errar",
      itens: [
        "Pergunte primeiro: **depende da empresa?** Se sim, é **interno** (Força ou Fraqueza). Se vem de fora, é **externo** (Oportunidade ou Ameaça).",
        "Depois: **ajuda ou atrapalha?** Interno que ajuda = **Força**; interno que atrapalha = **Fraqueza**; externo que ajuda = **Oportunidade**; externo que atrapalha = **Ameaça**.",
        "Ex.: equipe qualificada e marca reconhecida = **Forças**. Entrada de concorrentes = **Ameaça**. Novo bairro sem concorrência = **Oportunidade**. Sistema desatualizado = **Fraqueza**."
      ]
    },
    exemplo: {
      titulo: "5W2H na prática: reduzir o desperdício em 20%",
      texto: "**O quê:** reduzir desperdício de materiais em 20%. **Por quê:** cortar custos. **Quem:** supervisor da produção. **Onde:** linha de montagem. **Quando:** de janeiro a junho. **Como:** treinamento e controle semanal de perdas. **Quanto:** R$ 8.000 em treinamento."
    },
    atencao: [
      "Longo prazo + empresa toda = **estratégico**; departamento = **tático**; tarefas = **operacional**.",
      "**Missão** = razão de existir; **visão** = futuro desejado.",
      "SWOT = **diagnóstico**; 5W2H = **plano de ação**; organograma = **estrutura**.",
      "Forças e Fraquezas são **internas**; Oportunidades e Ameaças, **externas**."
    ],
    flash: [
      ["Planejamento estratégico", "Feito pela alta direção, para a empresa toda, no longo prazo."],
      ["Planejamento tático", "Feito pelos gerentes, para departamentos, no médio prazo."],
      ["Planejamento operacional", "Feito pelos supervisores, para tarefas e rotinas, no curto prazo."],
      ["Missão", "Propósito e razão de existir da organização."],
      ["O que significa SWOT/FOFA?", "Forças, Fraquezas (internas), Oportunidades e Ameaças (externas)."],
      ["Os 7 itens do 5W2H", "O quê, por quê, quem, onde, quando, como e quanto custa."],
      ["Para que serve o organograma?", "Mostrar a estrutura: departamentos, cargos e hierarquia."]
    ],
    quiz: [
      { q: "A entrada de novos concorrentes no mercado é, na SWOT, uma:", o: ["Fraqueza", "Ameaça", "Força"], c: 1, e: "Vem de fora e atrapalha → Ameaça." },
      { q: "Onde a empresa quer chegar no futuro é a sua:", o: ["Missão", "Visão", "Valores"], c: 1, e: "Visão = futuro desejado." },
      { q: "O gerente de marketing detalha ações do departamento para apoiar a estratégia. Esse planejamento é:", o: ["Estratégico", "Tático", "Operacional"], c: 1, e: "Departamento + gerência = tático." }
    ],
    mente: { centro: "Planejamento", ramos: [
      ["Níveis", ["Estratégico · empresa · longo prazo", "Tático · departamento · médio", "Operacional · tarefas · curto"]],
      ["Identidade", ["Missão · razão de existir", "Visão · onde quer chegar", "Valores · princípios"]],
      ["SWOT / FOFA", ["Forças (interno +)", "Fraquezas (interno −)", "Oportunidades (externo +)", "Ameaças (externo −)"]],
      ["5W2H", ["O quê · Por quê · Quem", "Onde · Quando", "Como · Quanto custa"]]
    ] }
  };

  /* ---------------- mapas mentais dos temas existentes ---------------- */
  var MENTES = {
    "a-rh": { centro: "Relações Humanas", ramos: [
      ["Quem e onde", ["Elton Mayo", "Western Electric · Hawthorne", "Década de 1930"]],
      ["Conclusões", ["Fator psicológico > físico", "Grupos informais", "Reconhecimento motiva"]],
      ["Visão do homem", ["Homem social", "Busca aceitação e pertencimento"]],
      ["Críticas", ["Visão romântica", "Pouca amostragem", "Oposição à Clássica"]]
    ] },
    "a-comp": { centro: "Teoria Comportamental", ramos: [
      ["Foco", ["Motivação", "Liderança", "Comportamento", "Decisão"]],
      ["Autores", ["Maslow · necessidades", "Herzberg · 2 fatores", "McGregor · X e Y", "Simon · decisão"]],
      ["Outros", ["Likert · 4 sistemas", "McClelland · realização, afiliação, poder", "Barnard · aceitação da autoridade"]]
    ] },
    "a-maslow": { centro: "Pirâmide de Maslow", ramos: [
      ["Primárias (base)", ["1 · Fisiológicas", "2 · Segurança"]],
      ["Secundárias (topo)", ["3 · Sociais", "4 · Estima", "5 · Autorrealização"]],
      ["Regra", ["Necessidade satisfeita não motiva", "Sobe-se nível a nível"]]
    ] },
    "a-herz": { centro: "Dois Fatores · Herzberg", ramos: [
      ["Higiênicos (extrínsecos)", ["Salário", "Condições de trabalho", "Segurança", "Supervisão", "Evitam insatisfação"]],
      ["Motivacionais (intrínsecos)", ["Reconhecimento", "Realização", "Responsabilidade", "Crescimento", "Geram satisfação"]]
    ] },
    "a-xy": { centro: "McGregor", ramos: [
      ["Teoria X", ["Não gostam de trabalhar", "Evitam responsabilidade", "Controle constante", "Liderança autoritária"]],
      ["Teoria Y", ["Trabalho é natural", "Buscam responsabilidade", "Autodireção", "Participação e autonomia"]]
    ] },
    "a-sis": { centro: "Teoria Sistêmica", ramos: [
      ["Autores", ["Bertalanffy · TGS", "Katz e Kahn"]],
      ["Sistema aberto", ["Entradas", "Processamento", "Saídas", "Feedback"]],
      ["Ideias-chave", ["Interdependência", "Sinergia", "Interação com o ambiente"]]
    ] },
    "a-cont": { centro: "Teoria Contingencial", ramos: [
      ["Ideia central", ["Tudo depende", "Não há forma única", "Adaptar ao ambiente"]],
      ["Estudos", ["Burns e Stalker · mecanicista × orgânica", "Lawrence e Lorsch · diferenciação e integração", "Woodward · tecnologia"]],
      ["Fatores", ["Ambiente", "Tecnologia", "Tamanho", "Estratégia", "Pessoas"]]
    ] },
    "a-func": { centro: "Funções administrativas", ramos: [
      ["PODC", ["Planejar · objetivos", "Organizar · recursos", "Dirigir · liderar", "Controlar · corrigir"]],
      ["Níveis", ["Estratégico · diretoria", "Tático · gerentes", "Operacional · supervisores"]],
      ["Origem", ["Fayol · POCCC", "Administrar = fazer fazer"]]
    ] },
    "a-hab": { centro: "Habilidades e competências", ramos: [
      ["Katz", ["Técnica · operacional", "Humana · todos os níveis", "Conceitual · estratégico"]],
      ["CHA", ["Conhecimento · saber", "Habilidade · saber fazer", "Atitude · querer fazer"]],
      ["Futuro", ["Dados e tecnologia", "Adaptabilidade", "Inteligência emocional", "ESG"]]
    ] }
  };

  /* renumera e junta tudo */
  var ordem = { "a-rh": 3, "a-comp": 4, "a-maslow": 5, "a-herz": 6, "a-xy": 7, "a-sis": 8, "a-cont": 9, "a-func": 10, "a-hab": 11 };
  adm.temas.forEach(function (t) {
    if (ordem[t.id]) t.num = ordem[t.id];
    if (MENTES[t.id]) t.mente = MENTES[t.id];
  });
  adm.temas = [prova, cient, buro].concat(adm.temas, [plan]);
  /* vídeos rápidos narrados (arquivos .mp4 na raiz do site) */
  adm.temas.forEach(function (t) { if (t.id !== "a-prova") t.video = "adm-video-" + t.id.replace("a-", "") + ".mp4"; });
  adm.temas.sort(function (a, b) { return a.num - b.num; });
})();
