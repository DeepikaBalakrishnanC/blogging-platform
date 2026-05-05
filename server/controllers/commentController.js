const Comment = require("../models/Comment");

// ➕ Add comment
exports.addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      text: req.body.text,
      post: req.params.postId,
      user: req.user.id
    });

    res.json(comment);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// 📥 Get comments for a post
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId
    }).populate("user", "username");

    res.json(comments);
  } catch (err) {
    res.status(500).json(err.message);
  }
};