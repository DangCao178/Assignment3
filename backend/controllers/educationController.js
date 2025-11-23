const Education = require('../models/Education');

exports.create = async (req, res) => {
  try {
    const e = new Education(req.body);
    await e.save();
    res.json(e);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const list = await Education.find().sort('-createdAt');
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updated = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const removed = await Education.findByIdAndDelete(req.params.id);
    res.json({ removed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
