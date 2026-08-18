const Career = require('../models/Career');
const { AssessmentResult } = require('../models/Assessment');
const StudentProfile = require('../models/StudentProfile');

// Configurable weights
const WEIGHTS = {
  APTITUDE: 0.40,
  INTEREST: 0.30,
  ACADEMIC: 0.20,
  GOALS: 0.10
};

// Helper: Calculate personalized match for a single career
const calculateMatchForCareer = (career, assessment, profile) => {
  if (!assessment) {
    return {
      matchScore: null,
      reasons: ['Complete your assessment to see personalized match insights.'],
      improveAreas: []
    };
  }

  let aptitudeScore = 0;
  let interestScore = 0;
  let academicScore = 0;
  let goalsScore = 0;
  let matchReasons = [];
  let improveAreas = [];

  // 1. Aptitude Scoring (40%)
  let totalAptMatch = 0;
  const aptCategories = ['Numerical', 'Logical', 'Verbal', 'Spatial'];
  
  aptCategories.forEach(cat => {
    const studentApt = assessment.aptitudeScores?.[cat] || 0;
    const requiredApt = career.requiredAptitude?.[cat] || 0;
    
    if (requiredApt === 0) {
      totalAptMatch += 100;
    } else {
      let match = (studentApt / requiredApt) * 100;
      if (match > 100) match = 100;
      totalAptMatch += match;
    }

    if (studentApt >= requiredApt && requiredApt >= 50) {
      matchReasons.push(`Strong ${cat.toLowerCase()} ability aligns with this career`);
    } else if (studentApt < requiredApt && requiredApt >= 50) {
      improveAreas.push(`${cat} reasoning`);
    }
  });
  aptitudeScore = totalAptMatch / 4;

  // 2. Interest Scoring (30%)
  const studentInterests = Object.keys(assessment.interestScores || {})
    .sort((a, b) => assessment.interestScores[b] - assessment.interestScores[a]);
  
  let matchedInterests = 0;
  if (career.requiredInterests && career.requiredInterests.length > 0) {
    career.requiredInterests.forEach(interest => {
      if (studentInterests.includes(interest)) {
        matchedInterests++;
        matchReasons.push(`High interest in ${interest}`);
      }
    });
    interestScore = (matchedInterests / career.requiredInterests.length) * 100;
  } else {
    interestScore = 100;
  }

  // 3. Academic Scoring (20%)
  if (!profile || !profile.academicScores || Object.keys(profile.academicScores).length === 0) {
    academicScore = 75; // Graceful baseline
  } else {
    academicScore = 80;
  }

  // 4. Goals Scoring (10%)
  if (!profile || !profile.goals || profile.goals.length === 0) {
    goalsScore = 75; // Graceful baseline
  } else {
    goalsScore = 80;
  }

  const topReasons = matchReasons.slice(0, 4);
  if (topReasons.length === 0) {
    topReasons.push('Good foundational alignment with your profile');
  }

  const topImprove = improveAreas.slice(0, 3);
  if (topImprove.length === 0 && aptitudeScore < 100) {
    topImprove.push('Continuous skill refinement');
  }

  const finalScore = 
    (aptitudeScore * WEIGHTS.APTITUDE) +
    (interestScore * WEIGHTS.INTEREST) +
    (academicScore * WEIGHTS.ACADEMIC) +
    (goalsScore * WEIGHTS.GOALS);

  return {
    matchScore: Math.round(finalScore),
    reasons: topReasons,
    improveAreas: topImprove
  };
};

// 1. Get all careers (with search, category, sort)
const getAllCareers = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    let query = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { skills: { $regex: search, $options: 'i' } },
        { workAreas: { $regex: search, $options: 'i' } }
      ];
    }
    if (category && category !== 'All') {
      query.category = category;
    }

    let careers = await Career.find(query);

    // If student has assessment, calculate matchScore for each career so sorting by match is possible
    const studentId = req.user?._id;
    let assessment = null;
    let profile = null;
    if (studentId) {
      assessment = await AssessmentResult.findOne({ studentId }).sort({ createdAt: -1 });
      profile = await StudentProfile.findOne({ userId: studentId });
    }

    const careersWithMatch = careers.map(c => {
      const match = calculateMatchForCareer(c, assessment, profile);
      return {
        ...c.toObject(),
        matchScore: match.matchScore,
        reasons: match.reasons,
        improveAreas: match.improveAreas
      };
    });

    // Handle sorting
    if (sort === 'az') {
      careersWithMatch.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'za') {
      careersWithMatch.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sort === 'match') {
      careersWithMatch.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    } else if (sort === 'category') {
      careersWithMatch.sort((a, b) => a.category.localeCompare(b.category));
    }

    res.json(careersWithMatch);
  } catch (error) {
    console.error('Error fetching careers:', error);
    res.status(500).json({ message: 'Failed to fetch careers' });
  }
};

// 2. Get single career with full details & personalized match
const getCareerById = async (req, res) => {
  try {
    const career = await Career.findById(req.params.id);
    if (!career) {
      return res.status(404).json({ message: 'Career not found' });
    }

    const studentId = req.user?._id;
    let assessment = null;
    let profile = null;
    if (studentId) {
      assessment = await AssessmentResult.findOne({ studentId }).sort({ createdAt: -1 });
      profile = await StudentProfile.findOne({ userId: studentId });
    }

    const personalized = calculateMatchForCareer(career, assessment, profile);

    res.json({
      ...career.toObject(),
      personalized
    });
  } catch (error) {
    console.error('Error fetching career details:', error);
    res.status(500).json({ message: 'Failed to fetch career details' });
  }
};

// 3. Recommendation Engine (Top matches)
const getRecommendations = async (req, res) => {
  try {
    const studentId = req.user._id;

    const profile = await StudentProfile.findOne({ userId: studentId });
    const assessment = await AssessmentResult.findOne({ studentId }).sort({ createdAt: -1 });

    if (!assessment) {
      return res.status(400).json({ message: 'Assessment required for recommendations' });
    }

    const allCareers = await Career.find({});
    const recommendations = allCareers.map(career => {
      const match = calculateMatchForCareer(career, assessment, profile);
      return {
        career,
        matchScore: match.matchScore,
        reasons: match.reasons,
        improveAreas: match.improveAreas
      };
    });

    recommendations.sort((a, b) => b.matchScore - a.matchScore);
    res.json(recommendations);
  } catch (error) {
    console.error('Failed to generate recommendations:', error);
    res.status(500).json({ message: 'Failed to generate recommendations' });
  }
};

module.exports = {
  getAllCareers,
  getCareerById,
  getRecommendations
};
