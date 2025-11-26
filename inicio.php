<?php
// 1. INICIA A SESSÃO: Essencial para usar $_SESSION
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

// 2. VERIFICA O STATUS DE LOGIN
$logged_in = isset($_SESSION['user_id']);
$user_name = $logged_in ? ($_SESSION['user_name'] ?? 'Usuário') : ''; // Pega o nome, se existir

// 3. Verifica e exibe mensagens de status (ex: após login/logout)
$status = $_GET['status'] ?? '';
$message = '';

if ($status === 'login_sucesso') {
    $message = '<p class="status-message success">✅ Login realizado com sucesso! Bem-vindo(a), ' . htmlspecialchars($user_name) . '.</p>';
} elseif ($status === 'logout_sucesso') {
    $message = '<p class="status-message success">✅ Você saiu da sua conta.</p>';
} elseif ($status === 'cadastro_sucesso') {
    // Nota: O processa_login.php redireciona para login.php após cadastro, mas se mudar, a mensagem é essa.
    $message = '<p class="status-message success">✅ Cadastro realizado com sucesso!</p>';
}
?>

<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QUIZ - Início</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0" />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <nav class="main-header">
        <a href="#" class="nav-link active" data-target="home-popup">Início</a> 
        <a href="#" class="nav-link" data-target="study-popup" data-category="programacao">Programação</a>
        <a href="#" class="nav-link" data-target="study-popup" data-category="quimica">Química</a>
        <a href="#" class="nav-link" data-target="study-popup" data-category="historia">História</a>
        <a href="#" class="nav-link" data-target="study-popup" data-category="geografia">Geografia</a>
        <a href="#" class="nav-link" data-target="study-popup" data-category="matematica">Matemática</a>
        <a href="#" class="nav-link" data-target="study-popup" data-category="entretenimento">Entretenimento</a>
        
        <div class="user-area">
            <?php if ($logged_in): ?>
                <span class="user-name">Olá, <?php echo htmlspecialchars($user_name); ?></span>
                <a href="logout.php" class="nav-btn">Sair</a>
            <?php else: ?>
                <a href="login.php" class="nav-btn">Login / Cadastro</a>
            <?php endif; ?>
        </div>
    </nav>
    
    <?php echo $message; ?>

    <div class="home-popup popup-container active">
        <div class="home-container quiz-box">
            <h1 class="home-title">Bem-vindo ao QUIZ!</h1>
            <p class="home-subtitle">Teste seus conhecimentos em diversas áreas e veja até onde você consegue ir!</p>
            <button class="play-quiz-btn">
                Começar a Jogar
                <span class="material-symbols-rounded">play_arrow</span>
            </button>
        </div>
    </div>
    
    <div class="config-popup popup-container">
        <div class="config-container quiz-box">
            <h2 class="config-title">Configurar Quiz</h2>
            
            <div class="config-section">
                <h3>Escolha a Categoria:</h3>
                <div class="category-options">
                    <button class="category-option active" data-category="programacao">Programação</button>
                    <button class="category-option" data-category="quimica">Química</button>
                    <button class="category-option" data-category="historia">História</button>
                    <button class="category-option" data-category="geografia">Geografia</button>
                    <button class="category-option" data-category="matematica">Matemática</button>
                    <button class="category-option" data-category="entretenimento">Entretenimento</button>
                </div>
            </div>

            <div class="config-section">
                <h3>Número de Questões:</h3>
                <div class="num-questions-options">
                    <button class="num-questions-option" data-num="5">5</button>
                    <button class="num-questions-option active" data-num="10">10</button>
                    <button class="num-questions-option" data-num="15">15</button>
                </div>
            </div>

            <button class="start-quiz-btn">
                Iniciar Quiz!
                <span class="material-symbols-rounded">bolt</span>
            </button>
        </div>
    </div>
    
    <div class="study-popup popup-container">
      <div class="study-container quiz-box">
        <h2 class="study-title" id="study-category-title"></h2>
        <div class="study-content">
          <p id="study-content-text"></p>
          <div class="study-subcategories" id="study-subcategories">
            </div>
        </div>
        <button class="start-quiz-from-study-btn" data-category="">Começar Quiz</button>
      </div>
    </div>
    
    <div class="quiz-popup popup-container">
        <div class="quiz-container quiz-box">
          <header class="quiz-header">
            <h2 class="quiz-title">QUIZ</h2>
            <div class="quiz-timer">
              <span class="material-symbols-rounded">timer</span>
              <p class="timer-duration">15</p>
            </div>
          </header>
          <div class="quiz-content">
            <h1 class="question-text">Pergunta...</h1>
            <ul class="answer-options">
                </ul>
          </div>
          <div class="quiz-footer">
            <p class="question-status"><b>1</b> de <b>10</b> Questões</p>
            <button class="next-question-btn" style="display: none;">
              Próximo
              <span class="material-symbols-rounded">arrow_right_alt</span>
            </button>
          </div>
        </div>
    </div>
    
    <div class="result-popup popup-container">
      <div class="result-container quiz-box">
        <img src="quiz-over.png" class="result-img" alt="Quiz Concluído" />
        <h2 class="result-title">Quiz Concluído!</h2>
        <p class="result-message">Mensagem de desempenho.</p>
        <div class="result-stats">
          <p>Acertos: <span class="correct-score">0</span></p>
          <p>Erros: <span class="incorrect-score">0</span></p>
          <p>Total de Questões: <span class="total-questions">0</span></p>
        </div>
        <button class="try-again-btn">Tentar Novamente</button>
      </div>
    </div>

    <script src="questions.js"></script>
    <script src="script.js"></script>
  </body>
</html>