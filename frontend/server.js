const express = require('express');
const http = require('http'); 
const path = require('path');
const url = require('url');

const app = express();
const PORT = 3000;

// READ THE ENVIRONMENT VARIABLE FROM AWS
// If AWS doesn't provide one, default to localhost:5000
const API_URL = process.env.BACKEND_URL || "http://127.0.0.1:5000";

console.log("Frontend configured to talk to backend at:", API_URL);

// Serve HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Proxy Endpoint
app.get('/api/data', (req, res) => {
    // Parse the URL from the Environment Variable
    const parsedUrl = url.parse(API_URL);

    const options = {
        hostname: parsedUrl.hostname, // e.g., '127.0.0.1'
        port: parsedUrl.port,         // e.g., 5000
        path: '/',
        method: 'GET'
    };

    const request = http.request(options, (backendRes) => {
        let data = '';
        backendRes.on('data', (chunk) => data += chunk);
        backendRes.on('end', () => {
            try {
                res.json(JSON.parse(data));
            } catch (e) {
                res.status(500).json({ message: "Error parsing backend data" });
            }
        });
    });

    request.on('error', (error) => {
        console.error("Connection failed:", error);
        res.status(500).json({ message: "Could not connect to Backend" });
    });

    request.end();
});

app.listen(PORT, () => {
    console.log(`Frontend running on port ${PORT}`);
});