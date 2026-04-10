<?php
session_start();
if(!isset($_SESSION['admin_id'])) {
    header("Location: login.php");
    exit();
}
include '../config.php';

// Delete post
if(isset($_GET['delete'])) {
    $id = $_GET['delete'];
    $conn->query("DELETE FROM posts WHERE id=$id");
    header("Location: posts.php");
    exit();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Posts - SARDAR Admin</title>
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
        .btn-delete { background: #e74c3c; color: white; padding: 5px 10px; text-decoration: none; border-radius: 3px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Manage Posts</h1>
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
                <tr><th>ID</th><th>Title</th><th>Content</th><th>Views</th><th>Created</th><th>Actions</th></tr>
            </thead>
            <tbody>
                <?php
                $posts = $conn->query("SELECT * FROM posts ORDER BY id DESC");
                while($row = $posts->fetch_assoc()):
                ?>
                <tr>
                    <td><?php echo $row['id']; ?></td>
                    <td><?php echo htmlspecialchars($row['title']); ?></td>
                    <td><?php echo substr(htmlspecialchars($row['content']), 0, 50); ?>...</td>
                    <td><?php echo $row['views']; ?></td>
                    <td><?php echo $row['created_at']; ?></td>
                    <td>
                        <a href="?delete=<?php echo $row['id']; ?>" class="btn-delete" onclick="return confirm('Delete this post?')">Delete</a>
                    </td>
                </tr>
                <?php endwhile; ?>
            </tbody>
        </table>
    </div>
</body>
</html>