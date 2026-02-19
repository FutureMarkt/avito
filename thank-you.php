<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Спасибо за заявку | Экспертная помощь на Авито</title>
    <link rel="icon" href="images/cb152abb146e1d32c841d134d4966dd6.png">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
            background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            color: #fff;
        }
        .container {
            text-align: center;
            max-width: 500px;
        }
        .icon {
            font-size: 64px;
            margin-bottom: 24px;
        }
        h1 {
            font-size: 28px;
            margin-bottom: 16px;
            color: rgb(0, 255, 177);
        }
        p {
            font-size: 18px;
            line-height: 1.6;
            margin-bottom: 32px;
            opacity: 0.9;
        }
        .btn {
            display: inline-block;
            padding: 14px 32px;
            background: rgb(0, 255, 177);
            color: #000;
            text-decoration: none;
            font-weight: bold;
            border-radius: 25px;
            transition: background 0.3s;
        }
        .btn:hover {
            background: rgb(0, 230, 158);
        }
        .error { color: #ff6b6b; }
    </style>
</head>
<body>
    <div class="container">
        <?php
        $hasError = isset($_GET['error']) && $_GET['error'] === '1';
        $sent = !$hasError && (!isset($_GET['sent']) || $_GET['sent'] !== '0');
        if ($hasError):
        ?>
            <div class="icon">!</div>
            <h1 class="error">Заполните обязательные поля</h1>
            <p><?= isset($_GET['msg']) ? htmlspecialchars(urldecode($_GET['msg'])) : 'Пожалуйста, укажите имя и номер телефона.' ?></p>
        <?php elseif ($sent):
        ?>
            <div class="icon">✓</div>
            <h1>Спасибо за вашу заявку!</h1>
            <p>Мы получили ваше сообщение и свяжемся с вами в ближайшее время.</p>
        <?php else: ?>
            <div class="icon">!</div>
            <h1 class="error">Ошибка отправки</h1>
            <p>К сожалению, не удалось отправить заявку. Пожалуйста, свяжитесь с нами по телефону <a href="tel:+79312315550" style="color: rgb(0, 255, 177);">+7 (931) 231-55-50</a>.</p>
        <?php endif; ?>
        <a href="index.html" class="btn">Вернуться на главную</a>
    </div>
</body>
</html>
