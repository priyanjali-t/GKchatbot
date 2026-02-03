const OpenAI = require("openai");
const { greeting, exam, bye, default: defaultResponse } = require('../utils/responses');
const generalKnowledge = require("../utils/general_knowledge");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const getBotReply = async (message) => {
  // Check for common greetings and predefined responses
  const lowerMessage = message.toLowerCase().trim();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return greeting;
  } else if (lowerMessage.includes('exam') || lowerMessage.includes('syllabus') || lowerMessage.includes('notes')) {
    return exam;
  } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('exit')) {
    return bye;
  }

  // Check for general knowledge questions
  const questionMatch = Object.keys(generalKnowledge.commonQuestions).find(key => 
    lowerMessage.includes(key)
  );
  
  if (questionMatch) {
    return generalKnowledge.commonQuestions[questionMatch];
  }
  
  // Check for specific general knowledge topics
  const knowledgeMatch = Object.keys(generalKnowledge.generalKnowledge).find(key => 
    lowerMessage.includes(key)
  );
  
  if (knowledgeMatch) {
    return generalKnowledge.generalKnowledge[knowledgeMatch];
  }

  try {
    console.log('Attempting to call OpenAI API with message:', message);
    const response = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: message
        }
      ],
    });

    console.log('OpenAI response received:', response);
    const text = response.choices[0].message.content;
    return text || "Sorry, AI returned empty response.";
  } catch (error) {
    console.error("OpenAI API Error:", error);
    console.error("Error details:", error.response ? error.response.data : error.message);
    
    // Check for general knowledge questions as fallback
    const fallbackQuestionMatch = Object.keys(generalKnowledge.commonQuestions).find(key => 
      lowerMessage.includes(key)
    );
    
    if (fallbackQuestionMatch) {
      return generalKnowledge.commonQuestions[fallbackQuestionMatch];
    }
    
    // Check for specific general knowledge topics as fallback
    const fallbackKnowledgeMatch = Object.keys(generalKnowledge.generalKnowledge).find(key => 
      lowerMessage.includes(key)
    );
    
    if (fallbackKnowledgeMatch) {
      return generalKnowledge.generalKnowledge[fallbackKnowledgeMatch];
    }
    
    // Return a predefined response based on keywords if API fails
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return greeting;
    } else if (lowerMessage.includes('exam') || lowerMessage.includes('syllabus') || lowerMessage.includes('notes')) {
      return exam;
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('exit')) {
      return bye;
    }
    
    return defaultResponse;
  }
};


module.exports = { getBotReply };
