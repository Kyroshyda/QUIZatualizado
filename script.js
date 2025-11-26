// Acessando as perguntas do arquivo questions.js (Variável global definida no HTML)
// const questions

// --- REFERÊNCIAS DO DOM (Elementos do Quiz e Configuração) ---
const homePopup = document.querySelector(".home-popup");
const configPopup = document.querySelector(".config-popup");
const quizPopup = document.querySelector(".quiz-popup");
const resultPopup = document.querySelector(".result-popup");

const quizContainer = document.querySelector(".quiz-container");
const timerDisplay = document.querySelector(".timer-duration");
const questionStatus = document.querySelector(".question-status");
const nextQuestionBtn = document.querySelector(".next-question-btn");
const answerOptions = document.querySelector(".answer-options");
const questionText = document.querySelector(".question-text");
const configContainer = document.querySelector(".config-container");
const resultMessage = document.querySelector(".result-message");

const playQuizBtn = document.querySelector(".play-quiz-btn");
const navLinks = document.querySelectorAll(".main-header .nav-link");
const categoryButtons = document.querySelectorAll(".category-option");
const startQuizBtn = document.querySelector(".start-quiz-btn");
const tryAgainBtn = document.querySelector(".try-again-btn");

const studyPopup = document.querySelector(".study-popup");
const studyTitle = document.getElementById("study-category-title");
const studyContentText = document.getElementById("study-content-text");
const studySubcategories = document.getElementById("study-subcategories");
const startQuizFromStudyBtn = document.querySelector(".start-quiz-from-study-btn");


// --- VARIÁVEIS DE ESTADO DO QUIZ ---
let currentCategory = "programacao";
let numberOfQuestions = 10;
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let filteredQuestions = [];
let questionsIndexHistory = [];
let currentSubcategoryData = null; // Para guardar dados de estudo



function showScreen(targetClass) {
    document.querySelectorAll(".popup-container").forEach(popup => {
        popup.classList.remove("active");
    });

    const targetElement = document.querySelector(`.${targetClass}`);
    if (targetElement) {
        targetElement.classList.add("active");
    } else {
        console.error(`Elemento com classe .${targetClass} não encontrado.`);
    }
}


function normalizeText(text) {
    if (!text) return "";
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, "");
}


function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}



function startQuiz() {
 
    currentCategory = document.querySelector(".category-option.active").getAttribute("data-category");
    numberOfQuestions = parseInt(document.querySelector(".num-questions-option.active").getAttribute("data-num"));

   
    const categoryData = questions.find(q => q.category === currentCategory);
    if (!categoryData) {
        alert("Erro: Categoria não encontrada ou sem perguntas.");
        showScreen("home-popup");
        return;
    }
    
    filteredQuestions = categoryData.questions;
    questionsIndexHistory = [];
    currentQuestionIndex = 0;
    score = 0;

    const allIndexes = Array.from({ length: filteredQuestions.length }, (_, i) => i);
    shuffleArray(allIndexes);
    
    
    questionsIndexHistory = allIndexes.slice(0, Math.min(numberOfQuestions, filteredQuestions.length));
    
    // Se não houver perguntas suficientes
    if (questionsIndexHistory.length === 0) {
        alert("Erro: Nenhuma pergunta disponível para a categoria selecionada.");
        showScreen("config-popup");
        return;
    }
    
    numberOfQuestions = questionsIndexHistory.length; // Atualiza o total real
    
    // 1.4 Inicia a primeira pergunta
    showScreen("quiz-popup");
    renderQuestion();
}

// 2. Renderiza a Questão Atual
function renderQuestion() {
    clearInterval(timer); // Para o timer anterior
    timeLeft = 15; // Reinicia o tempo
    timerDisplay.textContent = timeLeft;
    nextQuestionBtn.style.display = 'none';
    answerOptions.innerHTML = ''; // Limpa as opções anteriores

    // Obtém o índice da pergunta na lista filtrada
    const questionIndex = questionsIndexHistory[currentQuestionIndex];
    const currentQuestion = filteredQuestions[questionIndex];

    // Atualiza o texto e status
    questionText.textContent = currentQuestion.question;
    questionStatus.innerHTML = `<b>${currentQuestionIndex + 1}</b> de <b>${numberOfQuestions}</b> Questões`;

    // Inicia o Timer
    startTimer();

    // Renderiza as opções
    currentQuestion.options.forEach((optionText, index) => {
        const li = document.createElement('li');
        li.textContent = optionText;
        li.setAttribute('data-index', index);
        li.classList.add('option-item');
        li.addEventListener('click', () => handleAnswer(li, index, currentQuestion.correctAnswer));
        answerOptions.appendChild(li);
    });
}

// 3. Inicia o Timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            // Tempo esgotado
            lockOptions();
            
            // Encontra e destaca a resposta correta
            const questionIndex = questionsIndexHistory[currentQuestionIndex];
            const correctIndex = filteredQuestions[questionIndex].correctAnswer;
            answerOptions.querySelector(`[data-index="${correctIndex}"]`).classList.add('correct');
            
            endQuestion(); // Passa para a próxima ou finaliza
        }
    }, 1000);
}

// Lida com a Resposta do Usuário
function handleAnswer(selectedOption, selectedIndex, correctAnswer) {
    clearInterval(timer); // Para o timer
    lockOptions(); // Impede mais cliques

    const isCorrect = selectedIndex === correctAnswer;
    
    // Marca visualmente
    if (isCorrect) {
        selectedOption.classList.add('correct');
        score++;
    } else {
        selectedOption.classList.add('incorrect');
        // Revela a resposta correta
        answerOptions.querySelector(`[data-index="${correctAnswer}"]`).classList.add('correct');
    }

    endQuestion();
}

// 5. Bloqueia as opções após uma resposta (ou tempo esgotado)
function lockOptions() {
    answerOptions.querySelectorAll('li').forEach(li => {
        li.style.pointerEvents = 'none';
    });
    nextQuestionBtn.style.display = 'block';
}

// 6. Finaliza a Questão e prepara a próxima
function endQuestion() {
    
    if (currentQuestionIndex + 1 >= numberOfQuestions) {
        // Se for a última pergunta, o botão "Próximo" chama endQuiz
        nextQuestionBtn.textContent = 'Ver Resultado';
        nextQuestionBtn.onclick = endQuiz;
    } else {
        // Se não for a última, chama renderQuestion para a próxima
        nextQuestionBtn.textContent = 'Próximo';
        nextQuestionBtn.onclick = () => {
             currentQuestionIndex++; // AVANÇA o índice
             renderQuestion();
        };
    }
}


// 7. Finaliza o Quiz e mostra os resultados
function endQuiz() {
    clearInterval(timer);
    
    const incorrectScore = numberOfQuestions - score;
    let message = '';

    if (score === numberOfQuestions) {
        message = '🏆 Parabéns! Você gabaritou o Quiz!';
    } else if (score >= numberOfQuestions * 0.7) {
        message = 'Quase lá! Excelente desempenho!';
    } else if (score >= numberOfQuestions * 0.5) {
        message = 'Bom trabalho! Continue estudando para melhorar.';
    } else {
        message = 'Você pode ir melhor! Tente novamente após revisar o conteúdo.';
    }

    // Atualiza a tela de resultados
    document.querySelector(".correct-score").textContent = score;
    document.querySelector(".incorrect-score").textContent = incorrectScore;
    document.querySelector(".total-questions").textContent = numberOfQuestions;
    resultMessage.textContent = message;
    
    showScreen("result-popup");
}

// 8. Inicia a tela de configuração
function startConfig(categoryKey = null) {
    if (categoryKey) {
        // Atualiza a categoria na tela de Configuração
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
            if (btn.getAttribute("data-category") === categoryKey) {
                btn.classList.add("active");
            }
        });
    }

    // Garante que o número de questões padrão (10) esteja ativo
    document.querySelectorAll(".num-questions-option").forEach((btn) => btn.classList.remove("active"));
    document.querySelector('.num-questions-option[data-num="10"]').classList.add("active");

    showScreen("config-popup");
}


// --- LÓGICA DE ESTUDO ---

// Função para iniciar a tela de estudo
function startStudy(categoryKey) {
    const categoryData = questions.find(q => q.category === categoryKey);
    
    if (!categoryData) {
        alert("Erro: Categoria de estudo não encontrada.");
        showScreen("home-popup");
        return;
    }
    
    currentSubcategoryData = categoryData.study;
    
    // Atualiza o botão de quiz para a categoria correta
    startQuizFromStudyBtn.setAttribute('data-category', categoryKey);

    // Se houver dados de estudo
    if (currentSubcategoryData) {
        studyTitle.textContent = currentSubcategoryData.title;
        studyContentText.innerHTML = `<p>${currentSubcategoryData.overview}</p>`;
        studySubcategories.innerHTML = '';

        // Renderiza botões de subcategorias
        if (currentSubcategoryData.topics) {
            Object.entries(currentSubcategoryData.topics).forEach(([topicKey, topicContent]) => {
                const button = document.createElement('button');
                button.textContent = topicKey;
                button.classList.add('study-topic-btn');
                button.addEventListener('click', () => showTopicDetails(topicKey, topicContent));
                studySubcategories.appendChild(button);
            });
        }
    } else {
        // Mensagem padrão se não houver dados de estudo
        const categoryDisplayName = categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
        studyTitle.textContent = categoryDisplayName;
        studyContentText.innerHTML = `<p>O conteúdo de estudo para ${categoryDisplayName} está sendo preparado! Você pode começar o Quiz imediatamente.</p>`;
        studySubcategories.innerHTML = '';
    }

    showScreen("study-popup");
}

// Função para exibir detalhes de um tópico específico
function showTopicDetails(topicKey, topicContent) {
    // Exibe o conteúdo do tópico (simplesmente substituindo o overview)
    studyContentText.innerHTML = `<h3>${topicKey}</h3><p>${topicContent}</p>`;
}


// --- LÓGICA DE AUTENTICAÇÃO (Para login.php) ---

const authToggle = document.querySelector(".auth-toggle");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

// Verifica se os elementos de login/cadastro existem (só existem em login.php)
if (authToggle && loginForm && signupForm) {
    
    const authToggleBtns = document.querySelectorAll(".auth-toggle-btn");

    function toggleAuthMode(mode) {
        // 1. Alterna o estado dos botões
        authToggleBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-mode') === mode) {
                btn.classList.add('active');
            }
        });

        // 2. Alterna o formulário visível
        if (mode === 'login') {
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
        } else {
            loginForm.classList.remove('active');
            signupForm.classList.add('active');
        }
    }

    // Listener para os botões de alternância
    authToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-mode');
            toggleAuthMode(mode);
        });
    });

    // Garante que o modo inicial seja 'login' ao carregar a página de login.php
    toggleAuthMode('login'); 
}


// --- LISTENERS GLOBAIS ---

// 1. Listener: Botão "JOGAR" na Home -> Configuração
if (playQuizBtn) {
    playQuizBtn.addEventListener("click", () => startConfig());
}

// 2. Listener: Botão "Iniciar Quiz" na Configuração
if (startQuizBtn) {
    startQuizBtn.addEventListener("click", startQuiz);
}

// 3. Listener: Botão "Tentar Novamente" na tela de resultados
if (tryAgainBtn) {
    tryAgainBtn.addEventListener("click", () => {
        // Volta para a tela Home e ativa o link "Início"
        showScreen("home-popup");
        // Desativa 'active' em todos os links e ativa no 'Início'
        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector('.nav-link[data-target="home-popup"]').classList.add("active");
    });
}

// 4. Listener: Botão "Começar Quiz" na tela de Estudo
if (startQuizFromStudyBtn) {
    startQuizFromStudyBtn.addEventListener("click", (e) => {
        const categoryKey = e.currentTarget.getAttribute('data-category');
        startConfig(categoryKey); // Usa a chave da categoria para iniciar a Configuração
    });
}

// 5. Listeners para a seleção de Categoria (Configuração)
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// 6. Listeners para a seleção de N. de Questões (Configuração)
document.querySelectorAll(".num-questions-option").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".num-questions-option").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// 7. Listener: Navegação principal (Links no cabeçalho)
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove 'active' de todos os links
        navLinks.forEach(l => l.classList.remove('active'));
        // Adiciona 'active' apenas no link clicado
        link.classList.add('active');
        
        const target = link.getAttribute('data-target');
        
        if (target === 'home-popup') {
            showScreen('home-popup');
        } else if (target === 'study-popup') {
            const categoryKey = link.getAttribute('data-category');
            startStudy(categoryKey); // Chama a função para a tela de estudo
        }
    });
});

// 8. Listener para o botão 'Próximo' no Quiz (garante a transição correta)
if (nextQuestionBtn) {
    // A função endQuestion já define o onclick correto (renderQuestion ou endQuiz)
    // Inicialmente, definimos a função padrão.
    nextQuestionBtn.onclick = () => {
         currentQuestionIndex++; 
         renderQuestion();
    };
}

// Garante que a tela inicial seja exibida ao carregar se não houver outra ativa
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector(".popup-container.active")) {
        showScreen("home-popup");
    }
    const statusMessage = document.querySelector(".status-message");

    if (statusMessage) {
        // Remove a mensagem após 5 segundos
        setTimeout(() => {
            statusMessage.remove(); 
            // Você também pode usar statusMessage.style.display = 'none';
        }, 5000); // 5000 milissegundos = 5 segundos
    }
});