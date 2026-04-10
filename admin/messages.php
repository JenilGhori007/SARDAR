<?php
session_start();
if(!isset($_SESSION['admin_id'])) {
    header("Location: login.php");
    exit();
}
include '../config.php';

// Mark as read
if(isset($_GET['read'])) {
    $id = $_GET['read'];
    $conn->query("UPDATE contacts SET status='read' WHERE id=$id");
    header("Location: messages.php");
}

// Delete message
if(isset($_GET['delete'])) {
    $id = $_GET['delete'];
    $conn->query("DELETE FROM contacts WHERE id=$id");
    header("Location: messages.php");
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Messages - SARDAR Admin</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f4f6f9; }
        .header { background: white; padding: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center; }
        .logout-btn { background: #e74c3c; color: white; padding: 8px 15px; text-decoration: none; border-radius: 5px; }
        .nav-menu { background: #2c3e50; padding: 0 20px; display: flex; gap: 20px; }
        .nav-menu a { color: white; text-decoration: none; padding: 15px 20px; display: inline-block; }
        .nav-menu a:hover { background: #34495e; }
        .content { padding: 20px; }
        table { width: 100%; background: white; border-collapse: collapse; border-radius: 10px; overflow: hidden; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #667eea; color: white; }
        .status-unread { background: #e74c3c; color: white; padding: 3px 8px; border-radius: 3px; font-size: 12px; }
        .status-read { background: #2ecc71; color: white; padding: 3px 8px; border-radius: 3px; font-size: 12px; }
        .btn-view { background: #3498db; color: white; padding: 5px 10px; text-decoration: none; border-radius: 3px; font-size: 12px; }
        .btn-delete { background: #e74c3c; color: white; padding: 5px 10px; text-decoration: none; border-radius: 3px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Contact Messages</h1>
        <a href="logout.php" class="logout-btn">Logout</a>
    </div>
    <div class="nav-menu">
        <a href="dashboard.php">📊 Dashboard</a>
        <a href="users.php">👥 Users</a>
        <a href="messages.php">💬 Messages</a>
        <a href="posts.php">📝 Posts</a>
    </div>
    <div class="content">
        <table>
            <thead>
                <tr><th>ID</th><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Status</th><th>Date</th><th>Actions</th></tr>
            </thead>
            <tbody>
                <?php
                $messages = $conn->query("SELECT * FROM contacts ORDER BY submitted_at DESC");
                while($row = $messages->fetch_assoc()):
                ?>
                <tr>
                    <td><?php echo $row['id']; ?></td>
                    <td><?php echo htmlspecialchars($row['name']); ?></td>
                    <td><?php echo htmlspecialchars($row['email']); ?></td>
                    <td><?php echo htmlspecialchars($row['subject']); ?></td>
                    <td><?php echo substr(htmlspecialchars($row['message']), 0, 50); ?>...</td>
                    <td><span class="status-<?php echo $row['status']; ?>"><?php echo $row['status']; ?></span></td>
                    <td><?php echo $row['submitted_at']; ?></td>
                    <td>
                        <?php if($row['status'] == 'unread'): ?>
                            <a href="?read=<?php echo $row['id']; ?>" class="btn-view">Mark Read</a>
                        <?php endif; ?>
                        <a href="?delete=<?php echo $row['id']; ?>" class="btn-delete" onclick="return confirm('Delete this message?')">Delete</a>
                    </td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
    </div>
</body>
</html>