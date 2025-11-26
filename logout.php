<?php
// 1. INICIA A SESSÃO: É obrigatório iniciar a sessão antes de destruí-la.
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

// 2. Destrói todas as variáveis de sessão:
session_unset();

// 3. Destrói a sessão em si
session_destroy();

// 4. Redireciona para a página inicial com mensagem de sucesso
header('Location: index.php?status=logout_sucesso');
exit;
?>