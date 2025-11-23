const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
  school: String,
  qualification: String,
  startDate: String,
  endDate: String,
  description: String
}, { timestamps: true });

module.exports = mongoose.model('Education', educationSchema);
