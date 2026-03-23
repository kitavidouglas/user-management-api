const express = require('express');
const logger = require('./middleware/logger');
const auth = require('./middleware/auth');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

// Routes with Middleware Injection
app.use('/api/users', auth, userRoutes);

app.listen(PORT, () => {
    console.log('------------------------------------------');
    console.log(`Server active: http://localhost:${PORT}`);
    console.log('Auth Header required: x-api-key: mit-secret-key-2026');
    console.log('------------------------------------------');
});
