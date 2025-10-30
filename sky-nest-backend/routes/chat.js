const express = require('express');
const router = express.Router();
const { searchDocs } = require('../services/docSearch');
const { askPerplexity } = require('../services/perplexity');

/**
 * @route POST /api/chat
 * @description Handle chat messages and return responses
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Message is required and must be a string',
      });
    }

    // First, try to find the answer in local documentation
    const localHits = searchDocs(message);
    if (localHits.length > 0) {
      return res.json({
        success: true,
        source: 'local',
        response: localHits[0].content,
        section: localHits[0].section,
      });
    }

    // If no local match, try the Perplexity API with context
    try {
      // Get relevant sections from the documentation to provide context
      const contextSections = searchDocs(message, 3); // Get top 3 relevant sections
      
      // Create a context string from the relevant sections
      let context = 'Relevant information from our documentation:\n';
      contextSections.forEach((section, index) => {
        context += `\n--- Section: ${section.section} ---\n${section.content}\n`;
      });
      
      // Create a more detailed prompt for Perplexity
      const enhancedPrompt = `Context about SafeNet UAV Child Transport Service:
${context}

User question: ${message}

Please answer the user's question based on the context provided above. If the answer isn't in the context, use your general knowledge but keep the response relevant to UAV child transport services.`;
      
      const perplexityResponse = await askPerplexity(enhancedPrompt);
      return res.json({
        success: true,
        source: 'perplexity',
        response: perplexityResponse.answer,
        context_used: contextSections.map(s => s.section)
      });
    } catch (apiError) {
      console.error('Perplexity API error:', apiError);
      return res.status(500).json({
        success: false,
        error: 'Error querying the AI service',
        details: apiError.message,
      });
    }
  } catch (error) {
    console.error('Chat route error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
      details: error.message,
    });
  }
});

module.exports = router;
