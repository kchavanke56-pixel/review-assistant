module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt missing' });
    }

    const response = await fetch('https://api.aicredits.in/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.AICREDITS_API_KEY}`
      },
      body: JSON.stringify({
        model: 'anthropic/claude-3-5-haiku-20241022',
        max_tokens: 200,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('AICredits API error:', data);
      return res.status(500).json({ error: 'AI generation failed' });
    }

    const text = (data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content
      : ''
    ).trim();

    return res.status(200).json({ text });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};
