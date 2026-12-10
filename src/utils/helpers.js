/**
 * Strips HTML tags from raw TVMaze summaries
 * @param {string} html 
 * @returns {string}
 */
export function stripHtmlTags(html) {
  if (!html) return 'No description available.';
  // Strip tags and decode basic entities
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

/**
 * Extracts release year from premiere date string (YYYY-MM-DD)
 * @param {string} dateStr 
 * @returns {string}
 */
export function extractYear(dateStr) {
  if (!dateStr) return 'N/A';
  const year = dateStr.slice(0, 4);
  return isNaN(year) ? 'N/A' : year;
}

/**
 * Formats rating as "⭐ 8.5" or "⭐ N/A"
 * @param {number|null} rating 
 * @returns {string}
 */
export function formatRating(rating) {
  if (rating === null || rating === undefined || rating === '') {
    return 'N/A';
  }
  return `⭐ ${Number(rating).toFixed(1)}`;
}

/**
 * Safely truncates text
 * @param {string} text 
 * @param {number} maxLen 
 * @returns {string}
 */
export function truncateText(text, maxLen = 120) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trim() + '...';
}

/**
 * Formats runtime into a readable string (e.g. "60 mins" or "N/A")
 * @param {number|string|null|undefined} minutes 
 * @returns {string}
 */
export function formatRuntime(minutes) {
  if (!minutes || isNaN(Number(minutes))) return 'N/A';
  return `${minutes} mins`;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a readable date (e.g. "Sep 22, 1994")
 * @param {string|null|undefined} dateStr
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

