const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 'if', 'in',
  'into', 'is', 'it', 'no', 'not', 'of', 'on', 'or', 'such', 'that', 'the',
  'their', 'then', 'there', 'these', 'they', 'this', 'to', 'was', 'will', 'with'
]);

/**
 * Tokenizes a string into normalized terms for BM25 indexing and querying.
 * @param {string} text - The raw input document or search query.
 * @param {object} options - Optional configuration.
 * @returns {string[]} Array of processed tokens.
 */
export function tokenize(text, { removeStopWords = true, minLength = 2 } = {}) {
  if (!text || typeof text !== 'string') return [];

  return text
    .toLowerCase()
    // Replace punctuation and special characters with spaces (keeps alphanumeric & apostrophes inside words)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(token => {
      if (token.length < minLength) return false;
      if (removeStopWords && STOP_WORDS.has(token)) return false;
      return true;
    });
}

// --- Example Usage ---
// const doc = "BM25 is a ranking function used by search engines to estimate the relevance of documents!";
// console.log(tokenize(doc));
// Output: [ 'bm25', 'ranking', 'function', 'used', 'search', 'engines', 'estimate', 'relevance', 'documents' ]
