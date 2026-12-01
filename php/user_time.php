<?php
//By Ana Nikolaishvili 261265490
require_once __DIR__ . '/db.php';

function get_user_date($userID, $day = 'today', $format = 'Y-m-d') {
    global $pdo;

    $query = $pdo->prepare("SELECT timezone FROM users WHERE user_id = :id");
    $query->execute(['id' => $userID]);

    $timezone = $query->fetchColumn() ?: 'America/Toronto';

    try {
        $tz = new DateTimeZone($timezone);
    } catch (Exception $e) {
        $tz = new DateTimeZone('America/Toronto');
    }

    return (new DateTimeImmutable($day, $tz))->format($format);
}