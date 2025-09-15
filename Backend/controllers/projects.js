const Project = require("../models/Project");

const getProjects = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Get projects endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

const getProject = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Get single project endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

const createProject = async (req, res, next) => {
  try {
    res.status(201).json({
      success: true,
      message: "Create project endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

const updateProject = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Update project endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Delete project endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

const searchProjects = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Search projects endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

const getMyProjects = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Get my projects endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

const toggleProjectStatus = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Toggle project status endpoint - implementation needed",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  searchProjects,
  getMyProjects,
  toggleProjectStatus,
};
