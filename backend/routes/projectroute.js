const express = require("express");
const router = express.Router();

const {
  getProjects,
  getProjectById,
  createProject,
} = require("../controllers/projectController.js");

router.post("/", createProject);
router.get("/", getProjects);
router.get("/:id", getProjectById);

module.exports = router;
