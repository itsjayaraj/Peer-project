const Project = require("../models/Project");

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project Not Found" });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};



const createProject = async (req, res) => {
  try {
    const { title, description, tags, githubLink, liveDemoLink } = req.body;

    const project = await Project.create({
      title,
      description,
      tags,
      githubLink,
      liveDemoLink,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: "Failed to create project" });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
};
