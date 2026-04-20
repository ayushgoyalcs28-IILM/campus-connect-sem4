const db = require("../config/db");

// Send request
exports.sendRequest = (req, res) => {
  const { sender_id, receiver_id } = req.body;

  const sql = `
    INSERT INTO Connections (sender_id, receiver_id, status)
    VALUES (?, ?, 'pending')
  `;

  db.query(sql, [sender_id, receiver_id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Request sent" });
  });
};


// Accept request
exports.acceptRequest = (req, res) => {
  const { sender_id, receiver_id } = req.body;

  const sql = `
    UPDATE Connections
    SET status = 'accepted'
    WHERE sender_id = ? AND receiver_id = ?
  `;

  db.query(sql, [sender_id, receiver_id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Request accepted" });
  });
};


// Get connections
exports.getConnections = (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT u.user_id, u.name, u.email
    FROM Users u
    JOIN Connections c
    ON (u.user_id = c.sender_id OR u.user_id = c.receiver_id)
    WHERE (c.sender_id = ? OR c.receiver_id = ?)
    AND c.status = 'accepted'
    AND u.user_id != ?
  `;

  db.query(sql, [userId, userId, userId], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};