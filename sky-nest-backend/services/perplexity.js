const axios = require('axios');

/**
 * Sends a query to the Perplexity API
 * @param {string} query - The user's question or query
 * @returns {Promise<Object>} The API response
 * @throws {Error} If the API request fails
 */
async function askPerplexity(query) {
  try {
    const response = await axios.post(
      'https://api.perplexity.ai/v1/query',
      { 
        query,
        model: 'mistral-7b-instruct', // or another supported model
        max_tokens: 1000,
        temperature: 0.7,
      },
      { 
        headers: { 
          'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 10000, // 10 seconds timeout
      }
    );

    if (response.status !== 200) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    return {
      answer: response.data.answer,
      confidence: response.data.confidence,
      sources: response.data.sources || [],
    };
  } catch (error) {
    console.error('Error querying Perplexity API:', error);
    throw new Error('Failed to get response from AI service');
  }
}

module.exports = { askPerplexity };
