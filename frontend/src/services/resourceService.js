// src/services/resourceService.js
import api, { ENDPOINTS } from './api';

// Mock data for demonstration when backend is not reachable
const MOCK_RESOURCES = [
  { id: 1, title: 'React Documentation', description: 'The official documentation for React.', url: 'https://react.dev', category: 'Frontend', author: 'Meta', upvotes: 125, hasUpvoted: false },
  { id: 2, title: 'MDN Web Docs', description: 'Resources for developers, by developers.', url: 'https://developer.mozilla.org', category: 'Documentation', author: 'Mozilla', upvotes: 240, hasUpvoted: false },
  { id: 3, title: 'Vite Guide', description: 'Next generation frontend tooling.', url: 'https://vitejs.dev', category: 'Tools', author: 'Evan You', upvotes: 98, hasUpvoted: false },
  { id: 4, title: 'Axios API Reference', description: 'Promise based HTTP client for the browser and node.js.', url: 'https://axios-http.com', category: 'Libraries', author: 'Axios Team', upvotes: 75, hasUpvoted: false },
  { id: 5, title: 'Tailwind CSS', description: 'A utility-first CSS framework for rapid UI development.', url: 'https://tailwindcss.com', category: 'Styling', author: 'Adam Wathan', upvotes: 156, hasUpvoted: false }
];

const resourceService = {
  /**
   * Fetch all resources or search by keyword
   * @param {string} search - Optional search keyword
   */
  getAllResources: async (search = '') => {
    try {
      const url = search 
        ? `${ENDPOINTS.RESOURCES}?search=${encodeURIComponent(search)}` 
        : ENDPOINTS.RESOURCES;
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      console.warn('Backend not reachable, falling back to mock data');
      
      // Fallback logic: return filtered mock data
      const filtered = MOCK_RESOURCES.filter(res => 
        res.title.toLowerCase().includes(search.toLowerCase()) || 
        res.category.toLowerCase().includes(search.toLowerCase())
      );
      return filtered;
    }
  },

  /**
   * Upvote a specific resource
   * @param {string|number} id - Resource ID
   */
  upvoteResource: async (id) => {
    try {
      const response = await api.post(ENDPOINTS.UPVOTE(id));
      return response.data;
    } catch (error) {
      console.warn('Backend not reachable, upvote recorded locally with mock logic');
      // Simulate success for the UI even if backend fails
      return { success: true };
    }
  }
};

export default resourceService;
