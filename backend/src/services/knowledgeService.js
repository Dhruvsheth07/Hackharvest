const KnowledgeBase = require('../models/KnowledgeBase');
const Career = require('../models/Career');

/**
 * Searches the KnowledgeBase and Career models for context relevant to the student's question.
 * @param {string} query - Student's question
 * @param {string|null} careerId - Currently selected career ID
 * @returns {Promise<Array>} List of relevant knowledge snippets
 */
const searchKnowledge = async (query = '', careerId = null) => {
  try {
    const results = [];
    const lowerQuery = query.toLowerCase();

    // 1. If a specific career is selected or referenced, retrieve its full details
    if (careerId) {
      const activeCareer = await Career.findById(careerId);
      if (activeCareer) {
        results.push({
          source: 'Selected Career Profile',
          title: activeCareer.name,
          category: activeCareer.category,
          content: `Career: ${activeCareer.name} (${activeCareer.category})
Summary: ${activeCareer.simpleOverview || activeCareer.description}
Required Skills: ${activeCareer.skills?.join(', ')}
School Subjects: ${activeCareer.requiredSubjects?.join(', ')}
Education Pathways: ${activeCareer.educationRoutes?.join(' | ')}
Alternative Pathways: ${activeCareer.alternativeRoutes?.join(' | ')}
Work Areas: ${activeCareer.workAreas?.join(', ')}
Career Growth: ${activeCareer.growthStages?.join(' -> ')}
Challenges: ${activeCareer.challenges?.join('; ')}`
        });
      }
    }

    // 2. Look for career matches by name in query (e.g. "doctor", "software", "lawyer")
    const allCareers = await Career.find({}).lean();
    const mentionedCareers = allCareers.filter(c => 
      lowerQuery.includes(c.name.toLowerCase()) || 
      lowerQuery.includes(c.category.toLowerCase())
    );

    mentionedCareers.slice(0, 3).forEach(c => {
      // Avoid duplicate if already added
      if (!results.some(r => r.title === c.name)) {
        results.push({
          source: 'Career Database',
          title: c.name,
          category: c.category,
          content: `Career: ${c.name} (${c.category})
Summary: ${c.simpleOverview || c.description}
Education Routes: ${c.educationRoutes?.join(' | ')}
Alternative Routes: ${c.alternativeRoutes?.join(' | ')}
Skills Required: ${c.skills?.join(', ')}
School Subjects: ${c.requiredSubjects?.join(', ')}`
        });
      }
    });

    // 3. Search KnowledgeBase articles (regex/keyword search across tags, title, content)
    const keywords = lowerQuery.split(/\s+/).filter(w => w.length > 3);
    let kbArticles = [];

    if (keywords.length > 0) {
      const regexPatterns = keywords.map(kw => new RegExp(kw, 'i'));
      kbArticles = await KnowledgeBase.find({
        status: 'active',
        $or: [
          { title: { $in: regexPatterns } },
          { tags: { $in: regexPatterns } },
          { content: { $in: regexPatterns } }
        ]
      }).limit(5).lean();
    }

    if (kbArticles.length === 0) {
      // Fallback: fetch general high-yield guidance articles
      kbArticles = await KnowledgeBase.find({ status: 'active' }).limit(3).lean();
    }

    kbArticles.forEach(art => {
      results.push({
        source: 'Knowledge Base Article',
        title: art.title,
        category: art.category,
        content: art.content
      });
    });

    return results;
  } catch (error) {
    console.error('Error in searchKnowledge:', error);
    return [];
  }
};

module.exports = {
  searchKnowledge
};
