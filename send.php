<?php
/**
 * Form handler - sends contact form data to email
 * Test email: test@example.com (change for production)
 */

header('Content-Type: text/html; charset=utf-8');

// Test email - change to info@avito-bonus.ru for production
$to_email = 'test@example.com';
$subject = 'Новая заявка с avito-money.ru';

// Get form data
$name = isset($_POST['name']) ? trim(htmlspecialchars($_POST['name'])) : '';
$phone = isset($_POST['phone']) ? trim(htmlspecialchars($_POST['phone'])) : '';
$service = isset($_POST['service']) ? trim(htmlspecialchars($_POST['service'])) : '';
$comment = isset($_POST['comment']) ? trim(htmlspecialchars($_POST['comment'])) : '';

// Validate required fields
$errors = [];
if (empty($name)) {
    $errors[] = 'Укажите имя';
}
if (empty($phone)) {
    $errors[] = 'Укажите номер телефона';
}

if (!empty($errors)) {
    header('Location: thank-you.php?error=1&msg=' . urlencode(implode(', ', $errors)));
    exit;
}

// Build email body
$message = "Новая заявка с сайта avito-money.ru\n\n";
$message .= "Имя: $name\n";
$message .= "Телефон: $phone\n";
$message .= "Интересующая услуга: $service\n";
$message .= "Комментарий: $comment\n\n";
$message .= "---\n";
$message .= "Дата: " . date('d.m.Y H:i:s') . "\n";

$headers = [
    'From: noreply@avito-money.ru',
    'Reply-To: ' . $to_email,
    'X-Mailer: PHP/' . phpversion(),
    'Content-Type: text/plain; charset=UTF-8'
];

$mail_sent = @mail($to_email, $subject, $message, implode("\r\n", $headers));

if ($mail_sent) {
    header('Location: thank-you.php');
} else {
    header('Location: thank-you.php?sent=0');
}
exit;
