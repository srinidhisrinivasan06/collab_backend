import Project from '../Model/Project.js';
import { v4 as uuidv4 } from 'uuid';

export const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const userId = req.userId;

    const project = new Project({
      name,
      description,
      owner: userId,
      roomId: uuidv4()
    });

    await project.save();

    res.status(201).json({
      message: 'Project created successfully',
      project
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const userId = req.userId;

    const projects = await Project.find({
      $or: [
        { owner: userId },
        { collaborators: userId }
      ]
    }).populate('owner', 'email');

    res.json({ projects });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id)
      .populate('owner', 'email')
      .populate('collaborators', 'email');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json({ project });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.owner.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Project.findByIdAndDelete(id);

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
