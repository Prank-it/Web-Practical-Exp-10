const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Dynamic API Endpoints
app.get('/api/status', (req, res) => {
    res.json({
        status: 'online',
        uptime: process.uptime().toFixed(2) + ' seconds',
        platform: process.platform,
        nodeVersion: process.version,
        environment: process.env.NODE_ENV || 'production'
    });
});

app.get('/api/time', (req, res) => {
    const now = new Date();
    res.json({
        serverTime: now.toISOString(),
        localeTime: now.toLocaleString(),
        timestamp: Date.now()
    });
});

app.get('/api/server-info', (req, res) => {
    res.json({
        cloudPlatform: process.env.DYNO ? 'Heroku Dyno' : (process.env.AWS_REGION ? 'AWS Cloud' : 'Local / Cloud VPS'),
        port: PORT,
        memoryUsage: process.memoryUsage(),
        deployedBy: 'Prankit Srivastava (JSS University)'
    });
});

// Serve main frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Dynamic deployment server listening on http://localhost:${PORT}`);
});
