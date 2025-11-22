const express = require('express');
        const cors = require('cors');
        const axios = require('axios');
        const app = express();
        const PORT = process.env.PORT || 3000;

        app.use(cors());
        app.use(express.json());

        app.post('/get-video', async (req, res) => {
            const { url } = req.body;
            if (!url) return res.status(400).json({ error: 'URL is required' });

            try {
                const headers = {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36'
                };
                const response = await axios.get(url, { headers });
                const html = response.data;
                
                const videoUrlMatch = html.match(/meta property="og:video" content="([^"]+)"/);
                
                if (!videoUrlMatch) throw new Error('Video not found or private account');
                
                const videoUrl = videoUrlMatch[1].replace(/&amp;/g, '&');
                
                res.json({ status: 'success', download_link: videoUrl });
            } catch (error) {
                res.status(500).json({ error: error.message });
            }
        });

        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));