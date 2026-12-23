```javascript
/**
 * Vercel Serverless Function: /api/gemini
 * Berfungsi sebagai perantara aman antara frontend (index.html)
 * dan Google Gemini API agar GEMINI_API_KEY tidak terekspos ke publik.
 */
export default async function handler(req, res) {
    // Hanya izinkan metode POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: { message: 'Method Not Allowed' } });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({
            error: {
                message: 'GEMINI_API_KEY belum diatur di Environment Variables Vercel.'
            }
        });
    }

    try {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`;

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        return res.status(response.status).json(data);
    } catch (error) {
        return res.status(500).json({
            error: {
                message: 'Terjadi kesalahan pada server proxy: ' + error.message
            }
        });
    }
}
```
