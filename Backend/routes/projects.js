const express = require("express");
const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  searchProjects,
  getMyProjects,
  toggleProjectStatus,
} = require("../controllers/projects");
const { auth, client } = require("../middleware/auth");

const router = express.Router();

// Public routes
router.get("/", getProjects);
router.get("/search", searchProjects);
router.get("/:id", getProject);

// Protected routes
router.use(auth);

router.get("/my/projects", getMyProjects);

// Client only routes
router.post("/", client, createProject);
router.route("/:id").put(client, updateProject).delete(client, deleteProject);

router.put("/:id/toggle-status", client, toggleProjectStatus);

module.exports = router;
