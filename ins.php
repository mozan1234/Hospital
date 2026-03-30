<?php
// 1. إعدادات الاتصال بقاعدة البيانات
$host = "localhost";
$username = "root"; // المستخدم الافتراضي
$password = "";     // كلمة السر الافتراضية في XAMPP تكون فارغة
$dbname = "data";

$conn = new mysqli($host, $username, $password, $dbname);

// التأكد من الاتصال
if ($conn->connect_error) {
    die("فشل الاتصال: " . $conn->connect_error);
}

// 2. استقبال البيانات من النموذج
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $full_name = mysqli_real_escape_string($conn, $_POST['full_name']);
    $user_email = mysqli_real_escape_string($conn, $_POST['user_email']);
    $user_message = mysqli_real_escape_string($conn, $_POST['user_message']);

    // 3. استعلام الإدخال
    $sql = "INSERT INTO support_messages (full_name, user_email, user_message) 
            VALUES ('$full_name', '$user_email', '$user_message')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('تم إرسال رسالتك بنجاح!'); window.location.href='reception.html';</script>";
    } else {
        echo "خطأ: " . $sql . "<br>" . $conn->error;
    }
}

$conn->close();
?>