const jwt = require('jsonwebtoken');

exports.Auth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(' ')[1]; 

        const decoded = jwt.verify(token, process.env.secret);
        req.user = decoded;

        next();

    } catch (error) {
        console.log("JWT error:", error);
        return res.status(401).json({ message: "Invalid token" });
    }
};