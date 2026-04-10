<?php
session_start();
if(!isset($_SESSION['admin_id'])) {
    header("Location: login.php");
    exit();
}
include '../config.php';

// Get statistics
$total_users = $conn->query("SELECT COUNT(*) FROM users")->fetch_row()[0];
$total_messages = $conn->query("SELECT COUNT(*) FROM contacts")->fetch_row()[0];
$unread = $conn->query("SELECT COUNT(*) FROM contacts WHERE status='unread'")->fetch_row()[0];
$total_posts = $conn->query("SELECT COUNT(*) FROM posts")->fetch_row()[0];
?>

<!DOCTYPE html>
<html>
<head>
    <title>Dashboard - SARDAR Admin</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #f4f6f9;
        }
        .header {
            background: white;
            padding: 20px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .header h1 {
            font-size: 24px;
            color: #333;
        }
        .logout-btn {
            background: #e74c3c;
            color: white;
            padding: 8px 15px;
            text-decoration: none;
            border-radius: 5px;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            padding: 20px;
        }
        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        .stat-icon {
            font-size: 48px;
            margin-right: 20px;
        }
        .stat-info h3 {
            font-size: 32px;
            color: #333;
        }
        .stat-info p {
            color: #666;
        }
        .nav-menu {
            background: #2c3e50;
            padding: 0 20px;
            display: flex;
            gap: 20px;
        }
        .nav-menu a {
            color: white;
            text-decoration: none;
            padding: 15px 20px;
            display: inline-block;
        }
        .nav-menu a:hover {
            background: #34495e;
        }
        .content {
            padding: 20px;
        }
        .content h2 {
            margin-bottom: 15px;
        }
        table {
            width: 100%;
            background: white;
            border-collapse: collapse;
            border-radius: 10px;
            overflow: hidden;
        }
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }
        th {
            background: #667eea;
            color: white;
        }
        .status-unread {
            background: #e74c3c;
            color: white;
            padding: 3px 8px;
            border-radius: 3px;
            font-size: 12px;
        }
        .status-read {
            background: #2ecc71;
            color: white;
            padding: 3px 8px;
            border-radius: 3px;
            font-size: 12px;
        }
        .btn-view {
            background: #3498db;
            color: white;
            padding: 5px 10px;
            text-decoration: none;
            border-radius: 3px;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Welcome, <?php echo $_SESSION['admin_name']; ?>!</h1>
        <a href="logout.php" class="logout-btn">Logout</a>
    </div>
    
    <div class="nav-menu">
        <a href="dashboard.php">📊 Dashboard</a>
        <a href="users.php">👥 Users</a>
        <a href="messages.php">💬 Messages</a>
        <a href="posts.php">📝 Posts</a>
    </div>
    
    <div class="stats-grid">
        <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-info">
                <h3><?php echo $total_users; ?></h3>
                <p>Total Users</p>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">💬</div>
            <div class="stat-info">
                <h3><?php echo $total_messages; ?></h3>
                <p>Messages</p>
                <small>Unread: <?php echo $unread; ?></small>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon">📝</div>
            <div class="stat-info">
                <h3><?php echo $total_posts; ?></h3>
                <p>Total Posts</p>
            </div>
        </div>
    </div>
    
    <div class="content">
        <h2>Recent Messages</h2>
        <table>
            <thead>
                <tr><th>ID</th><th>Name</th><th>Email</th><th>Message</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
                <?php
                $recent = $conn->query("SELECT * FROM contacts ORDER BY submitted_at DESC LIMIT 5");
                while($row = $recent->fetch_assoc()):
                ?>
                <tr>
                    <td><?php echo $row['id']; ?></td>
                    <td><?php echo htmlspecialchars($row['name']); ?></td>
                    <td><?php echo htmlspecialchars($row['email']); ?></td>
                    <td><?php echo substr(htmlspecialchars($row['message']), 0, 50); ?>...</td>
                    <td><span class="status-<?php echo $row['status']; ?>"><?php echo $row['status']; ?></span></td>
                    <td><a href="messages.php" class="btn-view">View</a></td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
    </div>
</body>
</html>