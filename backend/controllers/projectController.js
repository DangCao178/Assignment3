const Project = require('../models/Project');

exports.create = async (req, res) => {
  try {
    const p = new Project(req.body);
    await p.save();
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const list = await Project.find().sort('-createdAt');
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const removed = await Project.findByIdAndDelete(req.params.id);
    res.json({ removed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
