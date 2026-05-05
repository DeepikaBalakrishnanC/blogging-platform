const Post = require("../models/Post");

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body || {};

    if (!title || !content) {
      return res.status(400).json("Title and content are required");
    }

    const post = await Post.create({
      title,
      content,
      author: req.user.id
    });

    const createdPost = await post.populate("author", "username");

    res.status(201).json(createdPost);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getPosts = async (req, res) => {
  try {
    const { page = 1, search = "" } = req.query;

    const posts = await Post.find({
      title: { $regex: search, $options: "i" }
    })
      .populate("author", "username")
      .skip((page - 1) * 5)
      .limit(5)
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username");

    res.json(post);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    // Check ownership
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json("Not allowed");
    }

    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (post.author.toString() !== req.user.id) {
      return res.status(403).json("Not allowed");
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json("Post deleted");
  } catch (err) {
    res.status(500).json(err.message);
  }
};
