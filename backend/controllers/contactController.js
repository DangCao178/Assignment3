const Contact = require('../models/Contact');

exports.create = async (req, res) => {
  try {
    const c = new Contact(req.body);
    await c.save();
    res.json(c);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const contacts = await Contact.find().sort('-createdAt');
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const removed = await Contact.findByIdAndDelete(req.params.id);
    res.json({ removed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
