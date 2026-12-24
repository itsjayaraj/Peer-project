const Comment = require("../models/comment");

const addComment = async (req, res) => {
  try {
    const { projectId, text } = req.body;

    const comment = await Comment.create({
      projectId,
      text,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: "Error adding comment" });
  }
};

const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      projectId: req.params.projectId,
    }).sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching comments" });
  }
};

module.exports = { addComment, getComments };