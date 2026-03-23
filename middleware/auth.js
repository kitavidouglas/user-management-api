module.exports = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    if (apiKey === 'mit-secret-key-2026') {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
    }
};
