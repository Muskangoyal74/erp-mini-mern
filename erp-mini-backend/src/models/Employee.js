const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: String,
  salary: Number,
  joinDate: Date
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
