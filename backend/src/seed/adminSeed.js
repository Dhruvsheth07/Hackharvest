const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@careerpath.ai' });
    
    if (adminExists) {
      console.log('Admin user already exists!');
      process.exit();
    }

    await User.create({
      name: 'Super Admin',
      email: 'admin@careerpath.ai',
      password: 'adminpassword123',
      role: 'ADMIN',
    });

    console.log('Admin user created successfully');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
