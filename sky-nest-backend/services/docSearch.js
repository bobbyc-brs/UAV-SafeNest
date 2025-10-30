const { loadPolicyManual } = require('../utils/latexParser');

// Load the policy manual when the module is imported
const policyManual = loadPolicyManual();

/**
 * Searches the policy manual for relevant sections based on the query
 * @param {string} query - The search query
 * @param {number} [limit] - Maximum number of results to return (optional)
 * @returns {Array} Array of matching sections with their content
 */
function searchDocs(query, limit) {
  if (!query || typeof query !== 'string') {
    return [];
  }

  const queryTerms = query.toLowerCase().split(/\s+/);
  const results = [];

  // Score each section based on term matches
  for (const [section, content] of Object.entries(policyManual)) {
    const lowerSection = section.toLowerCase();
    const lowerContent = content.toLowerCase();
    
    let score = 0;
    
    // Calculate score based on term matches
    for (const term of queryTerms) {
      if (lowerSection.includes(term)) {
        score += 2; // Higher weight for matches in section title
      }
      if (lowerContent.includes(term)) {
        score += 1;
      }
    }
    
    if (score > 0) {
      results.push({
        section,
        content,
        score
      });
    }
  }

  // Sort by score in descending order and limit results if needed
  results.sort((a, b) => b.score - a.score);
  
  return limit ? results.slice(0, limit) : results;
}

module.exports = { searchDocs };
