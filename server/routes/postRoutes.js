const express = require("express");
const router = express.Router();

const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost
} = require("../controllers/postController");

const auth = require("../middleware/authMiddleware");

// Public
router.get("/", getPosts);
router.get("/create", (req, res) => {
  res.status(405).json({
    message: "Use POST /api/posts with a Bearer token plus title and content in the request body."
  });
});
router.get("/:id", getPostById);

// Protected
router.post("/", auth, createPost);
router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);

module.exports = router;
