const express = require("express");
const router = express.Router();

const {
  createPost,
  getFeed,
  likePost
} = require("../controllers/postController");

router.post("/create", createPost);
router.get("/feed/:userId", getFeed);
router.post("/like", likePost);

module.exports = router;