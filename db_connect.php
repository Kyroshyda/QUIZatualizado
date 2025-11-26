<?php

$host = "localhost";
$dbname = "tcc"; // coloque aqui o nome EXATO do seu banco
$usuario = "root";
$senha = ""; // no WAMP a senha é vazia

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $usuario, $senha);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e) {
    die("Erro ao conectar ao banco de dados: " . $e->getMessage());
}

?>
