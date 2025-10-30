const fs = require('fs');
const path = require('path');

/**
 * Parses a LaTeX file into sections and subsections
 * @param {string} filePath - Path to the LaTeX file
 * @returns {Object} Object with section titles as keys and content as values
 */
function parseLatexToSections(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const sections = {};
    
    // Regex to match sections and their content
    const sectionRegex = /\\(?:section|subsection|subsubsection)\*?\{([^}]*)\}([\s\S]*?)(?=\\(?:section|subsection|subsubsection|$))/g;
    
    let match;
    while ((match = sectionRegex.exec(content)) !== null) {
      const title = match[1].trim();
      let body = match[2].trim();
      
      // Clean up the content
      body = body
        .replace(/\\begin\{.*?\}[\s\S]*?\\end\{.*?\}/g, '') // Remove environments
        .replace(/\\[a-zA-Z]+/g, '') // Remove LaTeX commands
        .replace(/\\./g, '') // Remove remaining escaped characters
        .replace(/\s+/g, ' ') // Normalize whitespace
        .trim();
      
      if (title && body) {
        sections[title] = body;
      }
    }
    
    return sections;
  } catch (error) {
    console.error('Error parsing LaTeX file:', error);
    throw new Error('Failed to parse LaTeX document');
  }
}

/**
 * Loads and parses the policy manual
 * @returns {Object} Parsed sections of the policy manual
 */
function loadPolicyManual() {
  const policyPath = path.join(__dirname, '../data/policy_manual.tex');
  return parseLatexToSections(policyPath);
}

module.exports = { 
  parseLatexToSections,
  loadPolicyManual
};
