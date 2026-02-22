const express = require('express');
const https = require('https');
const http = require('http');
const router = express.Router();

// Image proxy to avoid CORS issues with Wikipedia images
router.get('/proxy', (req, res) => {
    const url = req.query.url;
    if (!url) return res.status(400).send('Missing url param');

    // Only allow Wikipedia/Wikimedia URLs for security
    const allowed = ['upload.wikimedia.org', 'commons.wikimedia.org', 'en.wikipedia.org'];
    let hostname;
    try {
        hostname = new URL(url).hostname;
    } catch {
        return res.status(400).send('Invalid URL');
    }
    if (!allowed.some(a => hostname.endsWith(a))) {
        return res.status(403).send('URL not allowed');
    }

    const client = url.startsWith('https') ? https : http;
    const request = client.get(url, { headers: { 'User-Agent': 'F1History/1.0' } }, (response) => {
        if (response.statusCode !== 200) {
            return res.status(response.statusCode).send('Image fetch failed');
        }
        res.setHeader('Content-Type', response.headers['content-type'] || 'image/jpeg');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        response.pipe(res);
    });
    request.on('error', () => res.status(500).send('Proxy error'));
});

module.exports = router;
