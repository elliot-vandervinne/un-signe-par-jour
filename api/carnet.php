<?php
set_exception_handler(function ($erreur) {
    http_response_code(500);
    echo json_encode(array('erreur' => 'Les signes sont en panne'));
});
header('Content-Type: application/json; charset=utf-8');
require __DIR__ . '/connexion.php';
// Envoie un tableau PHP en JSON, avec un code HTTP, puis arrête le script.
function repondre($donnees, $code = 200)
{
    $json = json_encode($donnees, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    if ($json === false) {
        $code = 500;
        $json = json_encode(array('erreur' => json_last_error_msg()));
    }
    http_response_code($code);
    echo $json;
    exit;
}
// Vérifie la clé envoyée dans l'en-tête X-Cle. Sans elle, ou fausse : 401, et rien d'autre ne se passe.
// hash_equals compare en temps constant : la durée de la réponse ne trahit pas les premières lettres justes.
function exiger_la_cle($cle_ecriture)
{
    // Clé du modèle, trop courte ou absente : personne n'écrit, pas même avec elle.
    // Sans ce garde-fou, la phrase de identifiants.exemple.php, publique sur GitHub, ouvrirait votre base.
    if (!is_string($cle_ecriture) || strlen($cle_ecriture) < 16
        || $cle_ecriture === 'remplacez-par-votre-phrase-secrete') {
        repondre(array('erreur' => 'Clé d\'écriture non configurée sur le serveur'), 500);
    }
    $cle = isset($_SERVER['HTTP_X_CLE']) ? $_SERVER['HTTP_X_CLE'] : '';
    if ($cle === '' || !hash_equals($cle_ecriture, $cle)) {
        repondre(array('erreur' => 'Clé absente ou incorrecte'), 401);
    }
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    exiger_la_cle($cle_ecriture);
    $texte = file_get_contents('php://input');  
$recu  = json_decode($texte, true); // un tableau : $recu['titre'] vaut le titre envoyé en JSON
    if (isset($recu['titre']) && is_string($recu['titre']) && isset($recu['note']) && is_string($recu['note'])) {
        if (mb_strlen($recu['titre']) === 0 || mb_strlen($recu['titre']) > 200) {
            repondre(array('erreur' => 'Titre vide ou trop long'), 400);
        }
        if (mb_strlen($recu['note']) === 0 || mb_strlen($recu['note']) > 500) {
            repondre(array('erreur' => 'Note vide ou trop longue'), 400);
        }
        $stmt = $pdo->prepare('INSERT INTO carnet (titre, note) VALUES (?, ?)');
        if ($stmt->execute([$recu['titre'], $recu['note']])) {
            repondre(array('message' => 'Ajout réussi'), 201);
        } 
        }
        else {
    repondre(array('erreur' => 'Données manquantes'), 400);
}

}
if ($_SERVER['REQUEST_METHOD'] !== 'GET' && $_SERVER['REQUEST_METHOD'] !== 'HEAD') {
    repondre(array('erreur' => 'Méthode non autorisée'), 405);
}
$requete = $pdo->query('SELECT id, titre, note, garde_le FROM carnet ORDER BY garde_le DESC');
$carnet = $requete->fetchAll();

repondre(array('data' => $carnet));