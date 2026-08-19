export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { messages, sessionId, prospectData } = req.body;

  try {
    const response = await fetch(process.env.N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId,
        messages,
        prospectData,
        source: 'cle-et-pierre-site',
        timestamp: new Date().toISOString()
      })
    });

    if (!response.ok) throw new Error('Webhook error ' + response.status);

    const data = await response.json();
    res.json({ content: [{ text: data.reply }], updateProspect: data.updateProspect });

  } catch (err) {
    // Fallback si n8n est indisponible
    res.json({
      content: [{
        text: "Je rencontre une difficulté technique. Appelez-nous au +33 1 47 20 33 10."
      }]
    });
  }
}
