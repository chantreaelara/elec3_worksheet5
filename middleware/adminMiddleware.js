const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Forbidden. Administrator access required.'
        });
    }
    next();
};

module.exports = adminMiddleware;