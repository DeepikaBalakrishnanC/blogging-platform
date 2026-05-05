const express = require("express");
const router = express.Router();

const {
  addComment,
  getComments
} = require("../controllers/commentController");

const auth = require("../middleware/authMiddleware");

// GET comments
router.get("/:postId", getComments);

// ADD comment (protected)
router.post("/:postId", auth, addComment);

module.exports = router;