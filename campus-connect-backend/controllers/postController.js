const db = require("../config/db");

// Create post
exports.createPost = (req, res) => {
  const { user_id, content } = req.body;

  const sql = "INSERT INTO Posts (user_id, content) VALUES (?, ?)";

  db.query(sql, [user_id, content], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Post created" });
  });
};


// Get feed (IMPORTANT QUERY 🔥)
exports.getFeed = (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT p.*
    FROM Posts p
    JOIN Connections c 
    ON (p.user_id = c.sender_id OR p.user_id = c.receiver_id)
    WHERE (c.sender_id = ? OR c.receiver_id = ?)
    AND c.status = 'accepted'
    ORDER BY p.created_at DESC
  `;

  db.query(sql, [userId, userId], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};


// Like post
exports.likePost = (req, res) => {
  const { user_id, post_id } = req.body;

  const sql = "INSERT INTO Likes (user_id, post_id) VALUES (?, ?)";

  db.query(sql, [user_id, post_id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Post liked" });
  });
};