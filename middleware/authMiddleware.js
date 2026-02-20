const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // Get token from header (Format: Bearer <token>)
    const token = req.headers['authorization']?.split(' ')[1] || req.headers['x-access-token'];

    if (!token) {
        return res.status(403).json({ success: false, message: 'A token is required for authentication' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'MyJwtSecretKey567');
        req.user = decoded; // Add user info to request
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid Token' });
    }
};

module.exports = verifyToken;
