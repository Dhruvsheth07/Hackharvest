const { InterestQuestion, AptitudeQuestion, AssessmentAttempt, AssessmentResult } = require('../models/Assessment');

// 1. Get all Interest Questions
const getInterestQuestions = async (req, res) => {
  try {
    const questions = await InterestQuestion.find({});
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch interest questions' });
  }
};

// 2. Get all Aptitude Questions
const getAptitudeQuestions = async (req, res) => {
  try {
    // Optionally we could shuffle or limit, but the requirement is simple for now.
    // Exclude the correctAnswer so it's not sent to the frontend!
    const questions = await AptitudeQuestion.find({}).select('-correctAnswer');
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch aptitude questions' });
  }
};

// 3. Submit entire assessment and calculate results
const submitAssessment = async (req, res) => {
  const { interestAnswers, aptitudeAnswers } = req.body;
  const studentId = req.user._id;

  try {
    // 1. Calculate Interest Scores
    const interestScores = {};
    interestAnswers.forEach(answer => {
      const cat = answer.selectedCategory;
      if (cat) {
        interestScores[cat] = (interestScores[cat] || 0) + 1;
      }
    });

    // Normalize interest scores to percentages (optional, but requested simple count mapped to chart is fine, or simple count)
    // Actually, requirement says just store it. We'll store raw counts.

    // 2. Calculate Aptitude Scores
    // Fetch all aptitude questions with correct answers to grade them server-side
    const aptQuestions = await AptitudeQuestion.find({});
    const aptMap = {};
    aptQuestions.forEach(q => aptMap[q._id.toString()] = q);

    const sectionCounts = { Numerical: 0, Logical: 0, Verbal: 0, Spatial: 0 };
    const sectionCorrect = { Numerical: 0, Logical: 0, Verbal: 0, Spatial: 0 };

    // Count totals first based on the DB
    aptQuestions.forEach(q => {
      if (sectionCounts[q.category] !== undefined) {
         sectionCounts[q.category]++;
      }
    });

    aptitudeAnswers.forEach(ans => {
      const question = aptMap[ans.questionId];
      if (question) {
        if (question.correctAnswer === ans.selectedAnswer) {
          sectionCorrect[question.category]++;
        }
      }
    });

    // Score = correct / total * 100
    const aptitudeScores = {
      Numerical: sectionCounts.Numerical ? Math.round((sectionCorrect.Numerical / sectionCounts.Numerical) * 100) : 0,
      Logical: sectionCounts.Logical ? Math.round((sectionCorrect.Logical / sectionCounts.Logical) * 100) : 0,
      Verbal: sectionCounts.Verbal ? Math.round((sectionCorrect.Verbal / sectionCounts.Verbal) * 100) : 0,
      Spatial: sectionCounts.Spatial ? Math.round((sectionCorrect.Spatial / sectionCounts.Spatial) * 100) : 0,
    };

    // Save Attempt
    await AssessmentAttempt.create({
      studentId,
      interestAnswers,
      aptitudeAnswers,
      status: 'Completed'
    });

    // Save Result
    const result = await AssessmentResult.create({
      studentId,
      interestScores,
      aptitudeScores
    });

    res.status(201).json(result);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to submit assessment' });
  }
};

// 4. Get Assessment Results for the student
const getAssessmentResults = async (req, res) => {
  try {
    // Get the most recent result for the student
    const result = await AssessmentResult.findOne({ studentId: req.user._id }).sort({ createdAt: -1 });
    if (!result) {
      return res.status(404).json({ message: 'No results found' });
    }
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch results' });
  }
};

module.exports = {
  getInterestQuestions,
  getAptitudeQuestions,
  submitAssessment,
  getAssessmentResults
};
