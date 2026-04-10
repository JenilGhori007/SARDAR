<?php
echo "<h1>Database Test Page</h1>";
echo "<p>If you see this, PHP is working!</p>";
echo "<p>Current folder: " . __DIR__ . "</p>";

// Try to connect to database
$host = "localhost";
$username = "root";
$password = "";
$database = "sardar_db";

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    echo "<p style='color:red'>❌ Database connection failed: " . $conn->connect_error . "</p>";
    echo "<p>Make sure you've created the 'sardar_db' database in phpMyAdmin</p>";
} else {
    echo "<p style='color:green'>✅ Database connection successful!</p>";
    $conn->close();
}
?>