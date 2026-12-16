<?php
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/connexion.php';

$requete = $pdo->query('SELECT id, titre, note, garde_le FROM carnet ORDER BY garde_le DESC');
$carnet = $requete->fetchAll();

echo json_encode(array('data' => $carnet), JSON_UNESCAPED_UNICODE);