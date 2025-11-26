<?php
session_start();
require_once "db_connect.php"; 


if (!isset($_POST['action'])) {
   $_SESSION['flash'] = "Login realizado com sucesso! Bem-vindo(a), " . $user['nome'] . ".";
header("Location: index.php");
exit;
}

$action = $_POST['action'];


// =====================================================================
//  LOGIN
// =====================================================================

if ($action === "login") {
    $email = $_POST['email'] ?? '';
    $senha = $_POST['password'] ?? '';

    if (empty($email) || empty($senha)) {
        header("Location: login.php?erro=campos_vazios");
        exit;
    }

    
    $stmt = $conn->prepare("SELECT * FROM usuarios WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user || !password_verify($senha, $user['senha'])) {
        header("Location: login.php?erro=credenciais");
        exit;
    }

   
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_name'] = $user['nome'];

    header("Location: index.php?status=login_sucesso");
    exit;
}



==

if ($action === "signup") {
    $nome = $_POST['name'] ?? '';
    $email = $_POST['email'] ?? '';
    $senha = $_POST['password'] ?? '';
    $confirmar = $_POST['confirm_password'] ?? '';

    if (empty($nome) || empty($email) || empty($senha) || empty($confirmar)) {
        header("Location: login.php?erro=campos_vazios");
        exit;
    }

    // Senhas diferentes
    if ($senha !== $confirmar) {
        header("Location: login.php?erro=senhas_diferentes");
        exit;
    }

    // Verifica se o e-mail já existe
    $stmt = $conn->prepare("SELECT id FROM usuarios WHERE email = ?");
    $stmt->execute([$email]);

    if ($stmt->rowCount() > 0) {
        header("Location: login.php?erro=email_existe");
        exit;
    }

    // Cadastra usuário
    $hash = password_hash($senha, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)");

    if ($stmt->execute([$nome, $email, $hash])) {
        header("Location: login.php?cadastro=sucesso");
        exit;
    } else {
        header("Location: login.php?erro=cadastro_falhou");
        exit;
    }
}

?>
