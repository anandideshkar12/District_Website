const jwt = require('jsonwebtoken');

function readToken(req) {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7) : null;
}

// Attaches req.userId when a valid token is sent, but never blocks (guests can still book).
exports.optionalAuth = (req, res, next) => {
  const token = readToken(req);
  if (token) {
    try { req.userId = jwt.verify(token, process.env.JWT_SECRET).sub; } catch (e) { /* treat as guest */ }
  }
  next();
};

exports.requireAuth = (req, res, next) => {
  const token = readToken(req);
  if (!token) return res.status(401).json({ message: 'Please log in first.' });
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).sub;
    next();
  } catch (e) {
    res.status(401).json({ message: 'Session expired. Please log in again.' });
  }
};
