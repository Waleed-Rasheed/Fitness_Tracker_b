const jwt = require('jsonwebtoken');
const User = require('../Models/User');

const Auth = async (req, res, next) => {
    const auth = req.headers['authorization'];

    if (!auth) {
        return res.status(403).json({
            message: 'Unauthorized, JWT token is required',
            success: false
        });
    }

    try {
        const token = auth.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: 'User not found',
                success: false
            });
        }

        req.user = user;

        next();

    } catch (err) {
        return res.status(401).json({
            message: 'Unauthorized, token is invalid or expired',
            success: false
        });
    }
};

module.exports = { Auth };