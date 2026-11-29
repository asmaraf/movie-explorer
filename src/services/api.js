const BASE_URL = 'https://api.tvmaze.com';

/**
 * Fetch all popular/standard shows from TVMaze
 * @returns {Promise<Array>} Array of show objects
 */
export async function fetchShows() {
  try {
    const response = await fetch(`${BASE_URL}/shows`);
    if (!response.ok) {
      throw new Error(`Failed to fetch shows (${response.status}: ${response.statusText})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error in fetchShows:', error);
    throw error;
  }
}

/**
 * Search shows on TVMaze and normalizes output to standard show objects
 * @param {string} query 
 * @returns {Promise<Array>} Array of show objects
 */
export async function searchShows(query) {
  const trimmed = query.trim();
  if (!trimmed) {
    return fetchShows();
  }

  try {
    const response = await fetch(`${BASE_URL}/search/shows?q=${encodeURIComponent(trimmed)}`);
    if (!response.ok) {
      throw new Error(`Search request failed (${response.status}: ${response.statusText})`);
    }
    const rawResults = await response.json();
    // TVMaze returns [{ score, show: { ... } }, ...]. Flatten to show objects
    return rawResults
      .filter(item => item && item.show)
      .map(item => item.show);
  } catch (error) {
    console.error(`Error searching shows for "${query}":`, error);
    throw error;
  }
}

/**
 * Fetch a single show by its TVMaze ID
 * @param {number|string} id 
 * @returns {Promise<Object>} Show object
 */
export async function fetchShowById(id) {
  try {
    const response = await fetch(`${BASE_URL}/shows/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch show with ID ${id} (${response.status}: ${response.statusText})`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in fetchShowById for ID ${id}:`, error);
    throw error;
  }
}

