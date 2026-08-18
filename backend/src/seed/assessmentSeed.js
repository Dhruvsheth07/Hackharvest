const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { InterestQuestion, AptitudeQuestion } = require('../models/Assessment');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // Clear existing questions to avoid duplicates
    await InterestQuestion.deleteMany();
    await AptitudeQuestion.deleteMany();

    // Generate 30 dummy interest questions
    const interestQuestions = [];
    const categories = ['Technology', 'Healthcare', 'Business', 'Creativity', 'Science', 'Social', 'Communication', 'Leadership', 'Research', 'Finance'];
    
    for (let i = 1; i <= 30; i++) {
      interestQuestions.push({
        question: `Interest Question ${i}: What activity would you enjoy most?`,
        options: [
          { text: `Option A for Q${i}`, category: categories[i % categories.length] },
          { text: `Option B for Q${i}`, category: categories[(i+1) % categories.length] },
          { text: `Option C for Q${i}`, category: categories[(i+2) % categories.length] },
          { text: `Option D for Q${i}`, category: categories[(i+3) % categories.length] }
        ]
      });
    }

    // Generate 40 dummy aptitude questions (10 per section)
    const aptitudeQuestions = [];
    const aptCategories = ['Numerical', 'Logical', 'Verbal', 'Spatial'];
    
    for (let c = 0; c < aptCategories.length; c++) {
      for (let i = 1; i <= 10; i++) {
        aptitudeQuestions.push({
          question: `${aptCategories[c]} Question ${i}: Solve this problem.`,
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctAnswer: 'Option A', // Simplicity for demo
          category: aptCategories[c],
          difficulty: 'Medium'
        });
      }
    }

    await InterestQuestion.insertMany(interestQuestions);
    await AptitudeQuestion.insertMany(aptitudeQuestions);

    console.log('Assessment Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
