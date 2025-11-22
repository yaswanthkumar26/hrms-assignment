const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // 1. Get the token from the header (Format: "Bearer <token>")
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1]; // Remove "Bearer " word

  try {
    // 2. Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Attach user info to the request object
    req.user = decoded; 
    // Now every route has access to req.user.userId and req.user.orgId

    next(); // Move to the next function (controller)
  } catch (error) {
    res.status(400).json({ error: 'Invalid token.' });
  }
};