// Netlify function to proxy API requests
// This helps with CORS during development but is not recommended for production
exports.handler = async (event, context) => {
  const { httpMethod, body, headers, queryStringParameters, path } = event;
  
  // For production, it's better to deploy the backend separately
  // and configure REACT_APP_API_URL to point to your backend
  
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "API proxy function placeholder. Deploy backend separately for production use.",
      note: "Configure REACT_APP_API_URL environment variable in Netlify to point to your deployed backend."
    })
  };
};