<?php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}


if (isset($_SESSION['user_id'])) {
    header("Location: index.php?status=login_sucesso");
    exit;
}


$erro = $_GET['erro'] ?? '';
$cadastro = $_GET['cadastro'] ?? '';

$message = '';

if ($cadastro === 'sucesso') {
    $message = '<p class="status-message success">✅ Cadastro realizado com sucesso! Faça o login.</p>';
} elseif ($erro === 'credenciais') {
    $message = '<p class="status-message error">❌ E-mail ou senha incorretos.</p>';
} elseif ($erro === 'senhas_diferentes') {
    $message = '<p class="status-message error">❌ As senhas não coincidem.</p>';
} elseif ($erro === 'email_existe') {
    $message = '<p class="status-message error">❌ Este e-mail já está cadastrado.</p>';
} elseif ($erro === 'campos_vazios') {
    $message = '<p class="status-message error">⚠ Preencha todos os campos.</p>';
} elseif ($erro === 'cadastro_falhou') {
    $message = '<p class="status-message error">❌ Erro ao cadastrar. Tente novamente.</p>';
}

?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QUIZ - Login / Cadastro</title>
    
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0">

    <script>
        // Botão de voltar
        function goBackOrHome() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = 'index.php';
            }
        }

        // Alternar entre Login e Cadastro
        document.addEventListener("DOMContentLoaded", () => {
            const buttons = document.querySelectorAll(".auth-toggle");
            const loginForm = document.getElementById("login-form");
            const signupForm = document.getElementById("signup-form");

            buttons.forEach(btn => {
                btn.addEventListener("click", () => {
                    buttons.forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");

                    if (btn.dataset.mode === "login") {
                        loginForm.classList.add("active");
                        signupForm.classList.remove("active");
                    } else {
                        signupForm.classList.add("active");
                        loginForm.classList.remove("active");
                    }
                });
            });
        });
    </script>
</head>

<body>

<button class="back-btn" onclick="goBackOrHome()">
    <span class="material-symbols-rounded">arrow_back</span>
</button>

<div class="auth-wrapper">
    <div class="auth-box">

        <!-- MENSAGEM DO SISTEMA -->
        <?= $message ?>

        <!-- Botões de alternância -->
        <div class="auth-header">
            <button class="auth-toggle active" data-mode="login">Entrar</button>
            <button class="auth-toggle" data-mode="signup">Cadastrar</button>
        </div>

        <!-- Formulário de LOGIN -->
        <form class="auth-form active" id="login-form" action="processa_login.php" method="POST">
            <h2 class="auth-title">Acesse sua Conta</h2>

            <div class="form-group">
                <input type="email" name="email" placeholder="E-mail" required>
            </div>

            <div class="form-group">
                <input type="password" name="password" placeholder="Senha" required>
            </div>

            <input type="hidden" name="action" value="login">

            <button type="submit" class="auth-submit-btn">Entrar</button>
        </form>

        <!-- Formulário de CADASTRO -->
        <form class="auth-form" id="signup-form" action="processa_login.php" method="POST">
            <h2 class="auth-title">Criar Conta</h2>

            <div class="form-group">
                <input type="text" name="name" placeholder="Nome Completo" required>
            </div>

            <div class="form-group">
                <input type="email" name="email" placeholder="E-mail" required>
            </div>

            <div class="form-group">
                <input type="password" name="password" placeholder="Senha" required>
            </div>

            <div class="form-group">
                <input type="password" name="confirm_password" placeholder="Confirmar Senha" required>
            </div>

            <input type="hidden" name="action" value="signup">

            <button type="submit" class="auth-submit-btn">Cadastrar</button>
        </form>

    </div>
</div>

</body>
</html>
