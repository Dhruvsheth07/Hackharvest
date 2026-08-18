/**
 * AI Career Counsellor Service
 * Implements RAG contextual guidance with fallback intelligence for secondary students.
 */

const DISCLAIMER = "\n\n*Note: Career guidance is advisory and your final decision should consider your interests, circumstances, and discussion with trusted adults/professionals.*";

/**
 * Generates an intelligent, personalized counselling response using the student's actual profile,
 * assessment results, and RAG knowledge snippets.
 */
const generateCounsellingResponse = async ({
  studentProfile,
  assessmentResults,
  recommendedCareers = [],
  careerContext = null,
  conversation = [],
  retrievedKnowledge = [],
  studentQuestion = ''
}) => {
  const qLower = studentQuestion.toLowerCase().trim();

  // Extract student profile data safely
  const studentName = studentProfile?.name || 'Student';
  const aptitude = assessmentResults?.aptitudeScores || { Numerical: 75, Logical: 80, Verbal: 70, Spatial: 65 };
  const interests = assessmentResults?.interestScores || {};
  
  // Sort interest categories by score
  const sortedInterests = Object.entries(interests)
    .sort((a, b) => b[1] - a[1])
    .map(([cat]) => cat);
  const topInterest = sortedInterests[0] || 'Technology';
  const secondInterest = sortedInterests[1] || 'Science';

  // Find top strengths
  const strengthList = [];
  if (aptitude.Logical >= 75) strengthList.push(`Strong Logical Reasoning (${aptitude.Logical}%)`);
  if (aptitude.Numerical >= 75) strengthList.push(`Solid Numerical Ability (${aptitude.Numerical}%)`);
  if (aptitude.Verbal >= 75) strengthList.push(`Good Verbal & Communication Skills (${aptitude.Verbal}%)`);
  if (aptitude.Spatial >= 75) strengthList.push(`High Spatial & Visual Thinking (${aptitude.Spatial}%)`);
  const strengthsText = strengthList.length > 0 ? strengthList.join(', ') : 'Consistent foundational abilities';

  // Check if an external LLM API key is present in environment (e.g. GEMINI_API_KEY)
  if (process.env.GEMINI_API_KEY) {
    try {
      const response = await callGeminiAPI({
        apiKey: process.env.GEMINI_API_KEY,
        studentName,
        aptitude,
        topInterest,
        secondInterest,
        strengthsText,
        recommendedCareers,
        careerContext,
        conversation,
        retrievedKnowledge,
        studentQuestion
      });
      if (response) {
        return response + DISCLAIMER;
      }
    } catch (err) {
      console.warn('External AI API call failed, switching to contextual intelligent fallback:', err.message);
    }
  }

  // --- Contextual Intelligent Fallback Engine ---
  return generateContextualFallback({
    qLower,
    studentQuestion,
    studentName,
    aptitude,
    topInterest,
    secondInterest,
    strengthsText,
    recommendedCareers,
    careerContext,
    retrievedKnowledge
  }) + DISCLAIMER;
};

/**
 * Context-aware intelligent fallback that maps student queries to structured, supportive guidance.
 */
function generateContextualFallback({
  qLower,
  studentQuestion,
  studentName,
  aptitude,
  topInterest,
  secondInterest,
  strengthsText,
  recommendedCareers,
  careerContext,
  retrievedKnowledge
}) {
  const topRecNames = recommendedCareers.slice(0, 3).map(r => r.career?.name || r.name).join(', ') || 'Software Engineer, Data Scientist, Cybersecurity Specialist';

  // 1. "I don't know what career to choose"
  if (
    qLower.includes("don't know") || 
    qLower.includes("confused") || 
    qLower.includes("which careers suit me") || 
    qLower.includes("what career to choose") ||
    qLower.includes("help me choose")
  ) {
    return `Hello ${studentName}! It is completely normal to feel unsure at this stage — exploring is the first step!

Looking at your assessment:
• **Key Strengths:** ${strengthsText}
• **Primary Interests:** ${topInterest} and ${secondInterest}

Based on this profile, your top matching pathways include **${topRecNames}**. 

Here is what I suggest you do next:
1. **Explore the Roadmaps:** Head to the Career Explorer to check the daily work and education routes for these careers.
2. **Experiment with Mini-Projects:** Try a 2-hour starter tutorial or activity in your top interest area.
3. **Compare Options:** Use our Career Comparison tool to see how two different fields balance skills, growth, and school subjects.

What kind of day-to-day work excites you most — building technology, helping people directly, or creative design?`;
  }

  // 2. "I want to become a doctor but my recommendation is software engineering"
  if (
    (qLower.includes("doctor") || qLower.includes("medicine") || qLower.includes("mbbs")) && 
    (qLower.includes("software") || qLower.includes("recommendation") || qLower.includes("recommend"))
  ) {
    return `That is a wonderful goal, ${studentName}! Remember: our recommendation system reflects where your *current* test scores align most naturally (such as your **Logical score of ${aptitude.Logical}%**), but **it is never a limit on what you can achieve**.

You can definitely pursue Medicine if that is your passion! Here is a constructive breakdown:

1. **Why Software was Recommended:** Your high Logical and Numerical problem-solving scores align very quickly with computing algorithms.
2. **Pathway to Medicine:** 
   • In Class 11–12, choose the **PCB stream (Physics, Chemistry, Biology)**.
   • Focus deeply on understanding NCERT concepts for NEET-UG.
3. **Actionable Growth Steps:**
   • Strengthen your biology memory retention and chemistry reaction mechanisms.
   • Build test endurance with timed mock quizzes.

If you ever want an intersection of both medicine and technology, fields like **Biomedical Engineering** or **HealthTech Data Science** offer incredible combined opportunities!`;
  }

  // 3. "Can I become a software engineer if my maths is weak?"
  if (
    (qLower.includes("software") || qLower.includes("programmer") || qLower.includes("coding") || qLower.includes("developer")) && 
    (qLower.includes("math") || qLower.includes("maths") || qLower.includes("weak"))
  ) {
    return `Yes, absolutely! Many successful software engineers were not "math prodigies" in school.

Here is why:
• **Logical Thinking > Complex Calculus:** Everyday programming focuses much more on step-by-step logic, problem breakdown, and design patterns (which your assessment shows you are capable of with a Logical score of **${aptitude.Logical}%**) rather than heavy advanced calculus.
• **Different Software Roles:** Areas like Web Development, UI Development, Mobile Apps, and Quality Assurance require foundational algebra and basic logic rather than higher mathematics.

**3-Step Action Plan:**
1. Start with an accessible programming language like **Python** or **JavaScript** to build confidence.
2. Practice building small, visual interactive projects (like a simple web app or calculator).
3. Focus on strengthening practical school math: basic algebra, arithmetic, and discrete reasoning.`;
  }

  // 4. "I like biology but don't want to become a doctor"
  if (
    (qLower.includes("biology") || qLower.includes("bio")) && 
    (qLower.includes("not doctor") || qLower.includes("don't want to be a doctor") || qLower.includes("alternative") || qLower.includes("without mbbs") || qLower.includes("without doctor"))
  ) {
    return `That is a great insight to have early! The life sciences field is vast and offers exciting, high-growth careers beyond traditional hospital clinical practice:

1. **Biotechnology & Genetic Engineering:** Work in cutting-edge labs designing sustainable biofuels, GMO crops, and novel therapeutics.
2. **Pharmacology & Pharmacy (B.Pharm / Pharm.D):** Specialize in drug formulation, pharmaceutical quality control, and clinical research trials.
3. **Biomedical Engineering:** Blend engineering and biology to create advanced medical devices like MRI machines, robotic prosthetics, and artificial organs.
4. **Bioinformatics / Computational Biology:** Combine biological research with data science to map genomes and analyze protein structures.
5. **Environmental & Marine Science:** Research ecosystems, wildlife conservation, and climate resilience.

Would you like to explore the roadmap for any of these specific options?`;
  }

  // 5. "What should I do after Class 10?" / Stream selection
  if (
    qLower.includes("after class 10") || 
    qLower.includes("class 10") || 
    qLower.includes("stream") || 
    qLower.includes("which stream") ||
    qLower.includes("10th")
  ) {
    return `Choosing your stream after Class 10 is an important milestone. Let's look at the three main streams through your profile:

1. **Science (PCM or PCB):**
   • *Best for:* Engineering, Medicine, Pure Sciences, Architecture, Computer Science, and Data Science.
   • *Fits your scores if:* You enjoy analytical problem solving and scientific curiosity (Your Logical: ${aptitude.Logical}%, Numerical: ${aptitude.Numerical}%).

2. **Commerce (with or without Maths):**
   • *Best for:* Chartered Accountancy (CA), Investment Banking, Corporate Finance, Business Management (BBA/MBA), and Entrepreneurship.
   • *Key Subjects:* Accountancy, Economics, Business Studies, Math.

3. **Arts / Humanities:**
   • *Best for:* Law, Civil Services (IAS/IPS), Journalism, UI/UX Design, Psychology, Public Policy, and Media.
   • *Key Subjects:* Political Science, Psychology, Sociology, History, English.

What subjects in school currently feel the most engaging and enjoyable for you?`;
  }

  // 6. "Help me compare engineering and design"
  if (
    (qLower.includes("compare") || qLower.includes("difference")) && 
    ((qLower.includes("engineering") && qLower.includes("design")) || (qLower.includes("tech") && qLower.includes("art")))
  ) {
    return `Here is a neutral, balanced comparison between **Engineering** and **Design**:

| Aspect | Engineering (e.g. Software/Mechanical) | Design (e.g. UI/UX / Product Design) |
|---|---|---|
| **Core Focus** | How things *work* technically, efficiency, architecture | How things *look, feel, and function* for users |
| **Mindset** | Algorithmic, mathematical, systematic | Empathetic, visual, user-centric, creative |
| **School Subjects** | Physics, Mathematics, Computer Science | Fine Arts, Psychology, Computer Basics |
| **Key Tools** | Python, Java, CAD, Cloud platforms | Figma, Adobe XD, Prototyping tools |
| **Common Careers** | Software Dev, Systems Engineer, Hardware Architect | UI/UX Designer, Product Designer, Art Director |

Both fields are in massive demand and actually work together constantly in modern tech teams! You can also check our **Career Comparison** tab to see them side-by-side.`;
  }

  // 7. Career-specific queries if user is asking about an active career
  if (careerContext) {
    return `Regarding **${careerContext.name}** (${careerContext.category}):

${careerContext.simpleOverview || careerContext.description}

• **Education Route:** ${careerContext.educationRoutes?.[0] || 'Bachelor degree in relevant domain'}
• **Key Skills:** ${careerContext.skills?.slice(0, 4).join(', ') || 'Domain expertise'}
• **Why it suits secondary students:** It provides structured long-term growth across ${careerContext.workAreas?.slice(0, 3).join(', ') || 'multiple industries'}.

Would you like to know more about the entrance exams, alternative bootcamps, or daily responsibilities for this role?`;
  }

  // 8. General Supportive Response using RAG context
  const kbSnippet = retrievedKnowledge[0]?.content ? `\n\n*Relevant Context:* ${retrievedKnowledge[0].title} — ${retrievedKnowledge[0].content.slice(0, 200)}...` : '';

  return `Thank you for asking, ${studentName}! 

Based on your profile with **${strengthsText}** and interest in **${topInterest}**, here is my guidance:

• You have strong foundational capabilities that can be channelled into multiple rewarding pathways.
• Exploring both your recommended careers (**${topRecNames}**) and other areas you are curious about is the best way to find clarity.
• Focus on building consistent study habits in school, trying out small hobby projects, and discussing with mentors.${kbSnippet}

Feel free to ask me anything specific about entrance exams, school streams, or career daily routines!`;
}

/**
 * Optional handler for live Gemini API calls if GEMINI_API_KEY is provided
 */
async function callGeminiAPI({
  apiKey,
  studentName,
  aptitude,
  topInterest,
  secondInterest,
  strengthsText,
  recommendedCareers,
  careerContext,
  conversation,
  retrievedKnowledge,
  studentQuestion
}) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  
  const systemPrompt = `You are a supportive, friendly AI Career Counsellor for secondary-level school students (Class 9-12).
Student Name: ${studentName}
Aptitude Scores: Logical: ${aptitude.Logical}%, Numerical: ${aptitude.Numerical}%, Verbal: ${aptitude.Verbal}%, Spatial: ${aptitude.Spatial}%
Top Interests: ${topInterest}, ${secondInterest}
Key Strengths: ${strengthsText}
Top Recommendations: ${recommendedCareers.map(r => r.career?.name || r.name).join(', ')}
${careerContext ? `Currently Selected Career Context: ${careerContext.name} (${careerContext.category})` : ''}

Knowledge Context:
${retrievedKnowledge.map(k => `[${k.title}]: ${k.content}`).join('\n')}

Guidelines:
- Speak simply, supportively, and encouragingly.
- Explain recommendations and areas to improve with actionable next steps.
- NEVER say "You cannot become X". Instead offer constructive pathways.
- Keep response concise, formatted with bullet points for readability.`;

  const messagesPayload = [
    { role: 'user', parts: [{ text: systemPrompt }] },
    ...conversation.slice(-4).map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    })),
    { role: 'user', parts: [{ text: studentQuestion }] }
  ];

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: messagesPayload })
  });

  if (!res.ok) {
    throw new Error(`Gemini API error: ${res.statusText}`);
  }

  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text;
}

module.exports = {
  generateCounsellingResponse
};
