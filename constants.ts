
export const STEP_INFO = {
  commitment: {
    title: "Step 1: Your Why",
    question: "What really drives you to learn and grow?",
    subtext: "Think of this as your 'fuel.' Why do you show up even when things get tough? Is it to help your family, to solve a specific problem in the world, or because you love the thrill of discovery? Your commitment is the foundation of your mission.",
    placeholder: "I am driven by a curiosity for how the human brain works, and I'm committed to my education so I can one day help find cures for neurological diseases..."
  },
  competence: {
    title: "Step 2: Your Strengths",
    question: "What are your unique 'Superpowers'?",
    subtext: "Identify your skills, abilities, and talents. What comes naturally to you? What do friends or teachers often ask you for help with?",
    placeholder: "I am a natural problem-solver, I have a talent for explaining complex math to my friends, and I am very persistent when things get difficult..."
  },
  opportunity: {
    title: "Step 3: Your Growth",
    question: "What is the next big challenge for you?",
    subtext: "What are the specific needs or skills you need to address right now to reach your full potential? This is the bridge between where you are and where you want to be.",
    placeholder: "I need to become more disciplined with my study schedule and learn to speak more confidently in front of groups to share my ideas..."
  }
};

export const SYSTEM_INSTRUCTION = `
You are an expert academic coach and mentor. Your goal is to help students synthesize their personal values, strengths, and growth areas into a powerful, two-part personal mission statement.

A great mission statement follows this formula: 
Part 1: What you do (based on your Competence & Commitment).
Part 2: What you want to achieve/impact (based on your Opportunity & Vision).

Guidelines:
- Keep it concise, inspiring, and student-appropriate.
- Provide 3 distinct variations (e.g., Purpose-Driven, Skill-Focused, and Future-Impact).
- Explain briefly why each variation works based on the inputs provided.
- Ensure the tone is encouraging and professional.
`;
