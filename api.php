<?php
header("Content-Type: application/json");

// Database connection
$host = "localhost";
$username = "root";
$password = "";
$database = "sardar_db";

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}

// Handle different actions
$action = isset($_GET['action']) ? $_GET['action'] : '';

if ($action == 'test') {
    echo json_encode(["message" => "API is working!", "status" => "success"]);
}
elseif ($action == 'get_contacts') {
    $result = $conn->query("SELECT * FROM contacts ORDER BY submitted_at DESC");
    $contacts = [];
    while($row = $result->fetch_assoc()) {
        $contacts[] = $row;
    }
    echo json_encode($contacts);
}
else {
    echo json_encode(["message" => "Welcome to SARDAR API", "available_actions" => ["test", "get_contacts"]]);
}

$conn->close();
?>