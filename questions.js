const questions = [
    {
      category: "programacao", 

      study: {
        title: "A Base da Programação Web",
        overview: "A programação é a arte de dar instruções a um computador. Na web, isso começa com a trinca fundamental: HTML (estrutura), CSS (estilo) e JavaScript (interatividade). Dominar esses conceitos é o primeiro passo para se tornar um desenvolvedor.",
        topics: {
            "HTML (Estrutura)": "HTML é a Linguagem de Marcação de Hipertexto. Ele usa tags para criar a estrutura e o esqueleto de uma página web, como cabeçalhos (<h1>), parágrafos (<p>) e links (<a>).",
            "CSS (Estilo)": "CSS significa Folhas de Estilo em Cascata. Ele é responsável pela aparência. Com o CSS, você define cores, fontes, tamanhos, e o layout visual da página HTML.",
            "JavaScript (Comportamento)": "JavaScript é a linguagem de programação que adiciona dinamismo e interatividade ao seu site. É usado para validar formulários, criar animações, e manipular elementos da página em tempo real (DOM)."
        }
      },
      
      questions: [
        {
          question: "O que significa a sigla HTML?",
          options: ["Hyper Text Pre Processor", "Linguagem de Marcação de Hipertexto", "Hyper Text Multiple Language", "Hyper Tool Multi Language"],
          correctAnswer: 1,
        },
        {
          question: "Qual das seguintes é uma maneira correta de declarar uma variável em JavaScript?",
          options: ["var x = 10;", "variable x = 10;", "int x = 10;", "let 10 = x;"],
          correctAnswer: 0,
        },
        {
          question: "Como você escreve um comentário de linha única em Python?",
          options: ["// Este é um comentário", "# Este é um comentário", "/* Este é um comentário */", ""],
          correctAnswer: 1,
        },
        {
          question: "O que significa a sigla CSS?",
          options: ["Folhas de Estilo em Cascata", "Colorful Style Sheets", "Computer Style Sheets", "Cascading Simple Sheets"],
          correctAnswer: 0,
        },
        {
          question: "Em JavaScript, qual a sintaxe correta para criar uma função?",
          options: ["create function myFunction()", "def function myFunction()", "func myFunction()", "function myFunction()"],
          correctAnswer: 3,
        },
        {
          question: "O que o operador 'typeof' faz em JavaScript?",
          options: ["Verifica o tipo de uma variável", "Declara uma variável", "Atribui um valor a uma variável", "Converte uma variável para outro tipo"],
          correctAnswer: 0,
        },
        {
          question: "Em C, como se define uma função que não retorna valor?",
          options: ["function myFunction()", "def myFunction()", "void myFunction()", "func myFunction()"],
          correctAnswer: 2,
        },
        {
          question: "Qual das seguintes é uma característica da linguagem Python?",
          options: ["Linguagem compilada", "Tipagem dinâmica", "Linguagem de baixo nível", "Tipagem estática"],
          correctAnswer: 1, 
        },
        {
          question: "Qual linguagem é amplamente utilizada para desenvolvimento nativo de aplicativos Android?",
          options: ["Python", "Java", "JavaScript", "C++"],
          correctAnswer: 1,
        },
        {
          question: "Qual o propósito principal do método 'forEach()' em JavaScript?",
          options: ["Remove elementos duplicados de um array", "Filtra elementos em um array", "Ordena um array", "Itera sobre cada elemento em um array"],
          correctAnswer: 3,
        },
        {
          question: "O que a palavra-chave 'return' faz em uma função?",
          options: ["Encerra a função e retorna um valor", "Continua a execução da função", "Sai da função sem retornar valor", "Encerra a execução do programa"],
          correctAnswer: 0,
        },
        {
          question: "Qual dos seguintes NÃO é um elemento HTML semântico?",
          options: ["<header>", "<footer>", "<div>", "<article>"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o principal propósito de um loop 'for' em programação?",
          options: ["Repetir código por um número especificado de vezes", "Repetir código até que uma condição seja verdadeira", "Definir uma função", "Avaliar condições no loop"],
          correctAnswer: 0,
        },
        {
          question: "Qual estrutura de dados é ideal para LIFO (Último a Entrar, Primeiro a Sair)?",
          options: ["Fila (Queue)", "Pilha (Stack)", "Lista encadeada", "Array"],
          correctAnswer: 1,
        },
        {
          question: "Qual comando é usado no Git para armazenar mudanças no repositório?",
          options: ["git commit", "git push", "git pull", "git add"],
          correctAnswer: 0,
        },
        {
          question: "O que a função 'map()' faz em JavaScript?",
          options: ["Ordena um array", "Filtra itens", "Cria um novo array com os resultados de uma função", "Modifica o array original"],
          correctAnswer: 2,
        },
        {
          question: "O que significa a sigla IDE no contexto de programação?",
          options: ["Um Ambiente de Desenvolvimento Integrado", "Uma função para execução de código", "Um interpretador", "Um método de entrada para escrever código"],
          correctAnswer: 0,
        },
        {
          question: "Qual das seguintes é uma característica fundamental da Programação Orientada a Objetos?",
          options: ["Encapsulamento", "Modularidade", "Recursão", "Gerenciamento de Memória"],
          correctAnswer: 0,
        },
        {
          question: "O que significa a sigla SQL?",
          options: ["Simple Question Language", "Systematic Query Language", "Standard Question Language", "Linguagem de Consulta Estruturada"],
          correctAnswer: 3,
        },
        {
          question: "Qual destes é um exemplo de banco de dados não-relacional (NoSQL)?",
          options: ["MongoDB", "MySQL", "PostgreSQL", "Oracle"],
          correctAnswer: 0,
        },
        {
          question: "Como você escreve um comentário em CSS?",
          options: ["// Este é um comentário", "/* Este é um comentário */", "# Este é um comentário", ""],
          correctAnswer: 1,
        },
        {
          question: "Qual dos seguintes algoritmos é usado para ordenar um array comparando pares de elementos adjacentes?",
          options: ["Bubble sort (Ordenação por bolha)", "Insertion sort", "Quick sort", "Merge sort"],
          correctAnswer: 0,
        },
        {
          question: "O que o bloco 'finally' em Java (e outras linguagens) faz?",
          options: ["Lida com todas as exceções", "Tenta lidar com exceções de tempo de execução", "Executa código garantidamente após try-catch", "Define o ponto de início da execução"],
          correctAnswer: 2,
        },
        {
          question: "Qual estrutura de dados é mais eficiente para buscar elementos rapidamente?",
          options: ["Árvore binária de busca", "Array", "Lista encadeada", "Fila (Queue)"],
          correctAnswer: 0,
        },
        {
          question: "Qual é a sintaxe correta para uma declaração condicional 'if' em JavaScript?",
          options: ["if (condição) {}", "if condição {}", "if {} else", "if {condição}"],
          correctAnswer: 0,
        },
      ],
    },
    {
      category: "quimica", // CHAVE PADRONIZADA (sem 'í')
      questions: [
        {
          question: "Qual é o símbolo químico para o Ouro?",
          options: ["Ag", "Fe", "Au", "Cu"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o nome do processo em que um sólido se transforma diretamente em gás?",
          options: ["Condensação", "Fusão", "Sublimação", "Evaporação"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o pH de uma solução neutra a 25°C?",
          options: ["0", "7", "14", "Depende do solvente"],
          correctAnswer: 1,
        },
        {
          question: "Qual é o gás mais abundante na atmosfera da Terra?",
          options: ["Oxigênio", "Gás Carbônico", "Nitrogênio", "Argônio"],
          correctAnswer: 2,
        },
        {
          question: "O que é um isótopo?",
          options: ["Átomos com o mesmo número de nêutrons", "Átomos com o mesmo número de prótons", "Moléculas com a mesma fórmula", "Átomos com massa diferente"],
          correctAnswer: 1,
        },
        {
          question: "Qual é a fórmula química da água?",
          options: ["O2", "CO2", "H2O", "H2O2"],
          correctAnswer: 2,
        },
        {
          question: "Qual ligação química envolve o compartilhamento de elétrons?",
          options: ["Iônica", "Metálica", "Covalente", "Van der Waals"],
          correctAnswer: 2,
        },
        {
          question: "Qual elemento químico é a base de toda a vida orgânica?",
          options: ["Oxigênio", "Hidrogênio", "Nitrogênio", "Carbono"],
          correctAnswer: 3,
        },
        {
          question: "Qual é a unidade padrão de concentração em Química?",
          options: ["Molalidade", "Molaridade (mol/L)", "Grama/Litro", "Percentagem"],
          correctAnswer: 1,
        },
        {
          question: "O que a Lei de Conservação da Massa afirma?",
          options: ["A massa aumenta após a reação", "A massa diminui após a reação", "A massa é criada na reação", "A massa é conservada na reação"],
          correctAnswer: 3,
        },
        {
          question: "Qual é o gás nobre mais leve?",
          options: ["Argônio", "Hélio", "Néon", "Xenônio"],
          correctAnswer: 1,
        },
        {
          question: "O que é um catalisador?",
          options: ["Um produto da reação", "Uma substância que diminui a temperatura", "Uma substância que acelera a reação", "Uma substância que muda o pH"],
          correctAnswer: 2,
        },
        {
          question: "Qual o número atômico do Oxigênio?",
          options: ["6", "7", "8", "9"],
          correctAnswer: 2,
        },
        {
          question: "O que significa 'redox' em reações químicas?",
          options: ["Redução de Oxigênio", "Reação de Dioxigênio", "Redução e Oxidação", "Radicais livres de Oxigênio"],
          correctAnswer: 2,
        },
        {
          question: "Qual ácido é o principal componente do suco gástrico?",
          options: ["Ácido Sulfúrico", "Ácido Cítrico", "Ácido Clorídrico", "Ácido Nítrico"],
          correctAnswer: 2,
        },
        {
          question: "O que é um polímero?",
          options: ["Um tipo de metal", "Uma molécula grande formada por unidades repetidas", "Um composto iônico", "Uma mistura homogênea"],
          correctAnswer: 1,
        },
        {
          question: "Qual o nome da tabela que organiza os elementos químicos?",
          options: ["Tabela de Massas", "Tabela de Isótopos", "Tabela Periódica", "Tabela Química"],
          correctAnswer: 2,
        },
        {
          question: "Qual é a temperatura de ebulição da água ao nível do mar em Celsius?",
          options: ["0°C", "50°C", "100°C", "212°C"],
          correctAnswer: 2,
        },
        {
          question: "O que é um elétron de valência?",
          options: ["O elétron mais pesado", "O elétron no núcleo", "O elétron na camada mais externa", "O elétron mais rápido"],
          correctAnswer: 2,
        },
        {
          question: "Qual a fórmula química do Sal Comum (Cloreto de Sódio)?",
          options: ["KCl", "NaCl", "CaCl2", "MgSO4"],
          correctAnswer: 1,
        },
        {
          question: "O que é alotropia?",
          options: ["Diferentes estados físicos de um elemento", "Diferentes formas cristalinas de um composto", "Diferentes estruturas do mesmo elemento", "Mudança de fase"],
          correctAnswer: 2,
        },
        {
          question: "Qual destes é um ácido forte?",
          options: ["Ácido Acético", "Ácido Sulfúrico", "Água", "Amônia"],
          correctAnswer: 1,
        },
        {
          question: "A reação de combustão é um exemplo de reação...",
          options: ["Endotérmica", "Exotérmica", "De Substituição", "De Precipitação"],
          correctAnswer: 1,
        },
        {
          question: "Qual é a definição de número de Avogadro?",
          options: ["O número de átomos em 1 grama", "O número de moléculas em 1 Litro", "A quantidade de entidades em 1 mol", "O número de elétrons livres"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o metal líquido à temperatura ambiente?",
          options: ["Ferro", "Chumbo", "Mercúrio", "Gálio"],
          correctAnswer: 2,
        },
      ],
    },
    {
      category: "historia", // CHAVE PADRONIZADA (sem 'ó')
      questions: [
        {
          question: "Em que ano a República foi proclamada no Brasil?",
          options: ["1822", "1888", "1889", "1900"],
          correctAnswer: 2,
        },
        {
          question: "Quem foi o primeiro presidente do Brasil?",
          options: ["Dom Pedro II", "Getúlio Vargas", "Deodoro da Fonseca", "Floriano Peixoto"],
          correctAnswer: 2,
        },
        {
          question: "Qual civilização construiu as pirâmides de Gizé?",
          options: ["Mesopotâmica", "Romana", "Egípcia", "Grega"],
          correctAnswer: 2,
        },
        {
          question: "Em que ano começou a Primeira Guerra Mundial?",
          options: ["1910", "1914", "1918", "1920"],
          correctAnswer: 1,
        },
        {
          question: "Quem foi o líder da Revolução Cubana junto com Fidel Castro?",
          options: ["Hugo Chávez", "Che Guevara", "Simón Bolívar", "Camilo Cienfuegos"],
          correctAnswer: 1,
        },
        {
          question: "Qual navegador português chegou ao Brasil em 1500?",
          options: ["Vasco da Gama", "Cristóvão Colombo", "Pedro Álvares Cabral", "Fernão de Magalhães"],
          correctAnswer: 2,
        },
        {
          question: "O Muro de Berlim foi derrubado em qual ano?",
          options: ["1985", "1989", "1991", "2000"],
          correctAnswer: 1,
        },
        {
          question: "Quem foi o autor da teoria da evolução por seleção natural?",
          options: ["Isaac Newton", "Albert Einstein", "Charles Darwin", "Galileu Galilei"],
          correctAnswer: 2,
        },
        {
          question: "O que foi a 'Guerra Fria'?",
          options: ["Um conflito direto entre EUA e URSS", "Uma corrida armamentista sem combate direto", "Uma guerra civil europeia", "Um conflito no Vietnã"],
          correctAnswer: 1,
        },
        {
          question: "Qual foi o império que dominou grande parte da Europa e do Mediterrâneo por séculos?",
          options: ["Império Persa", "Império Romano", "Império Asteca", "Império Britânico"],
          correctAnswer: 1,
        },
        {
          question: "A Idade Média terminou com a queda de qual cidade?",
          options: ["Roma", "Paris", "Constantinopla", "Londres"],
          correctAnswer: 2,
        },
        {
          question: "Quem foi o líder político indiano que defendeu a não-violência e a desobediência civil?",
          options: ["Jawaharlal Nehru", "Indira Gandhi", "Mahatma Gandhi", "Rajiv Gandhi"],
          correctAnswer: 2,
        },
        {
          question: "Qual foi o principal motivo da Inconfidência Mineira no Brasil?",
          options: ["Luta pela abolição da escravidão", "Oposição ao Quinto (imposto sobre o ouro)", "Disputas territoriais", "Defesa da monarquia"],
          correctAnswer: 1,
        },
        {
          question: "Qual evento é considerado o marco inicial da Revolução Francesa?",
          options: ["Queda do Muro de Berlim", "Tomada da Bastilha", "Execução do Rei Luís XVI", "Declaração dos Direitos do Homem"],
          correctAnswer: 1,
        },
        {
          question: "Quem foi Cleópatra?",
          options: ["Rainha da Mesopotâmia", "Imperatriz Romana", "Faraó Egípcia", "Rainha Grega"],
          correctAnswer: 2,
        },
        {
          question: "O Renascimento começou em qual país?",
          options: ["França", "Inglaterra", "Itália", "Alemanha"],
          correctAnswer: 2,
        },
        {
          question: "Qual foi o período da Ditadura Militar no Brasil?",
          options: ["1930 - 1945", "1954 - 1964", "1964 - 1985", "1985 - 1992"],
          correctAnswer: 2,
        },
        {
          question: "O Tratado de Tordesilhas foi assinado entre quais países?",
          options: ["França e Inglaterra", "Espanha e Portugal", "Portugal e Holanda", "Espanha e Itália"],
          correctAnswer: 1,
        },
        {
          question: "Em que ano a Declaração de Independência dos EUA foi adotada?",
          options: ["1776", "1789", "1800", "1865"],
          correctAnswer: 0,
        },
        {
          question: "Qual imperador romano legalizou o cristianismo?",
          options: ["Nero", "Augusto", "Constantino", "Diocleciano"],
          correctAnswer: 2,
        },
        {
          question: "Quem foi o ditador que liderou a União Soviética durante a Segunda Guerra Mundial?",
          options: ["Vladimir Lênin", "Nikita Khrushchev", "Josef Stalin", "Leon Trotski"],
          correctAnswer: 2,
        },
        {
          question: "Qual foi o movimento cultural e intelectual que precedeu a Revolução Francesa?",
          options: ["Romantismo", "Iluminismo", "Reforma Protestante", "Mercantilismo"],
          correctAnswer: 1,
        },
        {
          question: "Quem foi a rainha que reinou por mais tempo na história do Reino Unido?",
          options: ["Rainha Elizabeth I", "Rainha Vitória", "Rainha Elizabeth II", "Rainha Mary I"],
          correctAnswer: 2,
        },
        {
          question: "Qual invenção foi crucial para o início da Revolução Industrial?",
          options: ["A prensa de tipos móveis", "O motor a vapor", "O telégrafo", "O automóvel"],
          correctAnswer: 1,
        },
        {
          question: "Qual a capital do Império Bizantino?",
          options: ["Atenas", "Roma", "Bizâncio (depois Constantinopla)", "Alexandria"],
          correctAnswer: 2,
        },
      ],
    },
    {
      category: "geografia", // CHAVE PADRONIZADA (de 'geography' para 'geografia' sem 'í')
      _questions: [
        {
          question: "Qual é o rio mais longo do mundo?",
          options: ["Rio Amazonas", "Rio Nilo", "Rio Yangtze", "Rio Mississippi"],
          correctAnswer: 1,
        },
        {
          question: "Qual país é conhecido como a Terra do Sol Nascente?",
          options: ["China", "Coreia do Sul", "Japão", "Tailândia"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o maior oceano do mundo?",
          options: ["Oceano Atlântico", "Oceano Índico", "Oceano Ártico", "Oceano Pacífico"],
          correctAnswer: 3,
        },
        {
          question: "Qual país tem a maior população do mundo?",
          options: ["Índia", "China", "Estados Unidos", "Indonésia"],
          correctAnswer: 1,
        },
        {
          question: "Qual país é conhecido pela Grande Barreira de Coral?",
          options: ["Austrália", "Estados Unidos", "África do Sul", "Nova Zelândia"],
          correctAnswer: 0,
        },
        {
          question: "Qual é o menor país do mundo em área?",
          options: ["Mônaco", "Liechtenstein", "Cidade do Vaticano", "San Marino"],
          correctAnswer: 2,
        },
        {
          question: "Qual é a montanha mais alta do mundo?",
          options: ["K2", "Monte Kilimanjaro", "Monte Everest", "Monte Fuji"],
          correctAnswer: 2,
        },
        {
          question: "Qual é a capital do Canadá?",
          options: ["Ottawa", "Toronto", "Vancouver", "Montreal"],
          correctAnswer: 0,
        },
        {
          question: "Qual deserto é o maior deserto quente do mundo?",
          options: ["Deserto de Gobi", "Deserto do Atacama", "Deserto do Saara", "Deserto de Karakum"],
          correctAnswer: 2,
        },
        {
          question: "Qual país é conhecido como a Terra do Sol da Meia-Noite?",
          options: ["Suécia", "Finlândia", "Noruega", "Dinamarca"],
          correctAnswer: 2,
        },
        {
          question: "Qual é a cordilheira mais longa do mundo?",
          options: ["Himalaia", "Montanhas Rochosas", "Cordilheira dos Andes", "Alpes"],
          correctAnswer: 2,
        },
        {
          question: "Qual rio flui através do Egito?",
          options: ["Rio Amazonas", "Rio Yangtze", "Rio Nilo", "Rio Ganges"],
          correctAnswer: 2,
        },
        {
          question: "Qual é a maior ilha do mundo?",
          options: ["Groenlândia", "Nova Guiné", "Bornéu", "Madagascar"],
          correctAnswer: 0,
        },
        {
          question: "Qual é a capital do Japão?",
          options: ["Pequim", "Seul", "Tóquio", "Hong Kong"],
          correctAnswer: 2,
        },
        {
          question: "Qual país possui o maior número de fusos horários?",
          options: ["Estados Unidos", "Rússia", "Canadá", "Austrália"],
          correctAnswer: 1,
        },
        {
          question: "Qual país é conhecido pela Torre Eiffel?",
          options: ["Alemanha", "Itália", "Espanha", "França"],
          correctAnswer: 3,
        },
        {
          question: "Qual é a cidade mais populosa do mundo?",
          options: ["Tóquio", "Xangai", "Cidade de Nova York", "Déli"],
          correctAnswer: 0,
        },
        {
          question: "Qual cordilheira está localizada na América do Sul?",
          options: ["Himalaia", "Montanhas Rochosas", "Montes Apalaches", "Cordilheira dos Andes"],
          correctAnswer: 3,
        },
        {
          question: "Qual continente é conhecido historicamente como o 'Continente Negro'?",
          options: ["Ásia", "África", "América do Sul", "Europa"],
          correctAnswer: 1,
        },
        {
          question: "Qual é a capital do Brasil?",
          options: ["Buenos Aires", "Rio de Janeiro", "Brasília", "São Paulo"],
          correctAnswer: 2,
        },
        {
          question: "Qual é a língua oficial do Brasil?",
          options: ["Espanhol", "Inglês", "Português", "Francês"],
          correctAnswer: 2,
        },
        {
          question: "Qual país tem o maior número de vulcões ativos?",
          options: ["Japão", "Indonésia", "Estados Unidos", "Itália"],
          correctAnswer: 1,
        },
        {
          question: "Qual cidade é conhecida pelo apelido 'A Grande Maçã' (The Big Apple)?",
          options: ["Los Angeles", "Cidade de Nova York", "Chicago", "São Francisco"],
          correctAnswer: 1,
        },
        {
          question: "Qual oceano está localizado a leste da África?",
          options: ["Oceano Índico", "Oceano Pacífico", "Oceano Antártico", "Oceano Atlântico"],
          correctAnswer: 3,
        },
        {
          question: "Qual é o segundo maior continente em área?",
          options: ["Ásia", "África", "América do Norte", "Europa"],
          correctAnswer: 1,
        },
      ],
      get questions() {
        return this._questions;
      },
      set questions(value) {
        this._questions = value;
      },
    },
    {
      category: "matematica", // CHAVE PADRONIZADA (de 'mathematics' para 'matematica' sem 'á')
      questions: [
        {
          question: "Qual é a raiz quadrada de 144?",
          options: ["10", "11", "12", "13"],
          correctAnswer: 2,
        },
        {
          question: "Quanto é 15 × 13?",
          options: ["180", "185", "195", "200"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o valor de 8³?",
          options: ["512", "216", "256", "128"],
          correctAnswer: 0,
        },
        {
          question: "Quanto é 48 ÷ 6?",
          options: ["7", "8", "9", "10"],
          correctAnswer: 1,
        },
        {
          question: "Qual é o valor de 3 + 5 × 4?",
          options: ["20", "22", "24", "23"],
          correctAnswer: 3,
        },
        {
          question: "Qual é a soma dos ângulos internos de um triângulo?",
          options: ["180°", "360°", "90°", "270°"],
          correctAnswer: 0,
        },
        {
          question: "Qual é o perímetro de um quadrado com lado de 4 cm?",
          options: ["12 cm", "16 cm", "20 cm", "24 cm"],
          correctAnswer: 1,
        },
        {
          question: "Quanto é 11²?",
          options: ["121", "131", "141", "111"],
          correctAnswer: 0,
        },
        {
          question: "Quanto é 9 × 12?",
          options: ["105", "110", "108", "120"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o valor de 16 ÷ 4?",
          options: ["2", "3", "4", "5"],
          correctAnswer: 2,
        },
        {
          question: "Quanto é 25% de 200?",
          options: ["30", "40", "50", "60"],
          correctAnswer: 2,
        },
        {
          question: "Qual é a área de um retângulo com 5 cm de comprimento e 8 cm de largura?",
          options: ["40 cm²", "50 cm²", "55 cm²", "60 cm²"],
          correctAnswer: 0,
        },
        {
          question: "Qual é o valor de 10 ÷ 2 + 3?",
          options: ["8", "7", "9", "6"],
          correctAnswer: 1,
        },
        {
          question: "Quanto é 3 × 7 + 2?",
          options: ["20", "21", "22", "23"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o maior divisor comum (MDC) de 24 e 36?",
          options: ["4", "6", "8", "12"],
          correctAnswer: 3,
        },
        {
          question: "Qual é o menor múltiplo comum (MMC) de 6 e 8?",
          options: ["24", "32", "48", "56"],
          correctAnswer: 0,
        },
        {
          question: "Qual é o valor de 2³ × 3?",
          options: ["24", "15", "18", "12"],
          correctAnswer: 0,
        },
        {
          question: "Qual é o valor de 10 × (5 + 3)?",
          options: ["53", "80", "60", "50"],
          correctAnswer: 1,
        },
        {
          question: "Qual é o valor de 14 × 14?",
          options: ["186", "196", "206", "216"],
          correctAnswer: 1,
        },
        {
          question: "Qual é a soma dos primeiros 10 inteiros positivos?",
          options: ["50", "55", "60", "65"],
          correctAnswer: 1,
        },
        {
          question: "Quanto é 12 × 15?",
          options: ["150", "160", "170", "180"],
          correctAnswer: 3,
        },
        {
          question: "Qual é a área de um círculo com raio de 3 cm? (Use π ≈ 3.14)",
          options: ["28.26 cm²", "31.42 cm²", "36.14 cm²", "39.14 cm²"],
          correctAnswer: 0,
        },
        {
          question: "Qual é o valor de (8 + 2) × 3?",
          options: ["30", "32", "34", "28"],
          correctAnswer: 0,
        },
        {
          question: "Qual é o valor de 50% de 80?",
          options: ["30", "35", "40", "45"],
          correctAnswer: 2,
        },
        {
          question: "Qual é o valor de 25 ÷ 5 × 3?",
          options: ["12", "15", "18", "20"],
          correctAnswer: 1,
        },
      ],
    },
    {
      category: "entretenimento", // CHAVE PADRONIZADA (de 'entertainment' para 'entretenimento')
      questions: [
        {
          question: "Quem ganhou o Oscar de Melhor Ator em 2022?",
          options: ["Leonardo DiCaprio", "Will Smith", "Joaquin Phoenix", "Matthew McConaughey"],
          correctAnswer: 1,
        },
        {
          question: "Qual filme ganhou o Oscar de Melhor Filme em 2021?",
          options: ["Parasita", "1917", "A Forma da Água", "Nomadland"],
          correctAnswer: 3,
        },
        {
          question: "Quem interpretou o personagem Jack Dawson no filme Titanic?",
          options: ["Leonardo DiCaprio", "Brad Pitt", "Johnny Depp", "Tom Hanks"],
          correctAnswer: 0,
        },
        {
          question: "Qual série de TV apresentou os personagens Daenerys Targaryen e Jon Snow?",
          options: ["Breaking Bad", "Game of Thrones", "The Witcher", "Vikings"],
          correctAnswer: 1,
        },
        {
          question: "Quem é conhecido mundialmente como o 'Rei do Pop'?",
          options: ["Michael Jackson", "Prince", "Whitney Houston", "Elvis Presley"],
          correctAnswer: 0,
        },
        {
          question: "Qual super-herói é conhecido por dizer a frase: 'Eu sou o Homem de Ferro'?",
          options: ["Pantera Negra", "Capitão América", "Thor", "Homem de Ferro"],
          correctAnswer: 3,
        },
        {
          question: "Qual franquia de filmes inclui um personagem chamado Luke Skywalker?",
          options: ["Guardiões da Galáxia", "Star Wars", "The Matrix", "Star Trek"],
          correctAnswer: 1,
        },
        {
          question: "Quem interpretou a personagem Hermione Granger na série de filmes Harry Potter?",
          options: ["Emma Watson", "Anne Hathaway", "Maggie Smith", "Natalie Portman"],
          correctAnswer: 0,
        },
        {
          question: "Quem dirigiu o filme 'A Origem' (Inception)?",
          options: ["James Cameron", "Steven Spielberg", "Christopher Nolan", "Martin Scorsese"],
          correctAnswer: 2,
        },
        {
          question: "Qual artista pop lançou o álbum 'Lover' em 2019?",
          options: ["Billie Eilish", "Taylor Swift", "Ed Sheeran", "Ariana Grande"],
          correctAnswer: 1,
        },
        {
          question: "Qual foi o primeiro videogame a apresentar o Mario como personagem principal?",
          options: ["Mario Kart", "Super Mario Bros.", "Donkey Kong", "The Legend of Zelda"],
          correctAnswer: 2,
        },
        {
          question: "Qual filme apresenta a famosa frase, 'Aqui está olhando para você, garoto'?",
          options: ["Casablanca", "Cidadão Kane", "O Poderoso Chefão", "E o Vento Levou"],
          correctAnswer: 0,
        },
        {
          question: "Qual país venceu a Copa do Mundo FIFA em 2018?",
          options: ["França", "Alemanha", "Argentina", "Brasil"],
          correctAnswer: 0,
        },
        {
          question: "Quem criou o personagem de quadrinhos Homem-Aranha?",
          options: ["Jack Kirby", "Stan Lee", "Steve Ditko", "John Romita"],
          correctAnswer: 1,
        },
        {
          question: "Em qual filme Heath Ledger interpretou o Coringa?",
          options: ["O Cavaleiro das Trevas", "Batman Begins", "O Cavaleiro das Trevas Ressurge", "Coringa"],
          correctAnswer: 0,
        },
        {
          question: "Qual banda é conhecida pelo sucesso 'Bohemian Rhapsody'?",
          options: ["The Rolling Stones", "Led Zeppelin", "Queen", "The Beatles"],
          correctAnswer: 2,
        },
        {
          question: "Qual atriz estrelou como Katniss Everdeen na franquia 'Jogos Vorazes'?",
          options: ["Kristen Stewart", "Shailene Woodley", "Jennifer Lawrence", "Emma Stone"],
          correctAnswer: 2,
        },
        {
          question: "Quem interpretou o papel do Coringa no filme 'Coringa' de 2019?",
          options: ["Heath Ledger", "Johnny Depp", "Joaquin Phoenix", "Jared Leto"],
          correctAnswer: 2,
        },
        {
          question: "Qual filme de animação da Disney apresenta a canção 'Um Mundo Ideal'?",
          options: ["Cinderela", "Aladdin", "A Bela e a Fera", "A Pequena Sereia"],
          correctAnswer: 1,
        },
        {
          question: "Qual série de TV apresenta os personagens Walter White e Jesse Pinkman?",
          options: ["Narcos", "Better Call Saul", "The Sopranos", "Breaking Bad"],
          correctAnswer: 3,
        },
        {
          question: "Quem cantou o sucesso 'Shape of You'?",
          options: ["Justin Bieber", "Ariana Grande", "Sam Smith", "Ed Sheeran"],
          correctAnswer: 3,
        },
        {
          question: "Qual filme ganhou o Oscar de Melhor Filme em 2020?",
          options: ["O Irlandês", "Era Uma Vez em Hollywood", "Parasita", "1917"],
          correctAnswer: 2,
        },
        {
          question: "Em que ano o filme 'Matrix' foi lançado?",
          options: ["1997", "1998", "2000", "1999"],
          correctAnswer: 3,
        },
        {
          question: "Qual ator interpretou Tony Stark/Homem de Ferro no Universo Cinematográfico Marvel?",
          options: ["Mark Ruffalo", "Chris Evans", "Robert Downey Jr.", "Chris Hemsworth"],
          correctAnswer: 2,
        },
        {
          question: "Qual cantora é conhecida como a 'Rainha do Pop'?",
          options: ["Mariah Carey", "Lady Gaga", "Whitney Houston", "Madonna"],
          correctAnswer: 3,
        },
      ],
    },
];