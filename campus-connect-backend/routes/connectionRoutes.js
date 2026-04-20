const express = require("express");
const router = express.Router();

const {
  sendRequest,
  acceptRequest,
  getConnections
} = require("../controllers/connectionController");

router.post("/send", sendRequest);
router.put("/accept", acceptRequest);
router.get("/:userId", getConnections);

module.exports = router;