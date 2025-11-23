require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const adminEmail = 'admin@example.com';
  const exists = await User.findOne({ email: adminEmail });
  if (exists) {
    console.log('Admin already exists.');
    mongoose.disconnect();
    return;
  }
  const hashed = await bcrypt.hash('Admin@123', 10);
  const admin = new User({
    name: 'Admin',
    email: adminEmail,
    password: hashed,
    role: 'admin'
  });
  await admin.save();
  console.log('Admin created: email=admin@example.com password=Admin@123');
  mongoose.disconnect();
};

run().catch(err => { console.error(err); mongoose.disconnect(); });
