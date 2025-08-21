// scripts/createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

mongoose.connect('mongodb://localhost:27017/cf_manager');

(async () => {
  const hashed = await bcrypt.hash('admin123', 10);
  const admin = new User({ email: 'admin@example.com', password: hashed, role: 'admin', name:"Eng.saged" });
  await admin.save();
  console.log('Admin created');
  process.exit();
})();
