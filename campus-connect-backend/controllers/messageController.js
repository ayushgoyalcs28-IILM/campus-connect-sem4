const db = require("../config/db");

// Send message
exports.sendMessage = (req, res) => {
  const { sender_id, receiver_id, message_text } = req.body;

  const sql = `
    INSERT INTO Messages (sender_id, receiver_id, message_text)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [sender_id, receiver_id, message_text], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Message sent" });
  });
};


// Get chat history
exports.getMessages = (req, res) => {
  const { user1, user2 } = req.params;

  const sql = `
    SELECT *
    FROM Messages
    WHERE (sender_id = ? AND receiver_id = ?)
       OR (sender_id = ? AND receiver_id = ?)
    ORDER BY timestamp
  `;

  db.query(sql, [user1, user2, user2, user1], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};