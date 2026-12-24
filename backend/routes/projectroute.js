const express = require("express");
const router = express.Router();

const {
  getProjects,
  getProjectById,
  createProject,
} = require("../controllers/projectController");

router.post("/", createProject);
router.get("/", getProjects);
router.get("/:id", getProjectById);

module.exports = router;
