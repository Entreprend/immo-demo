export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const data = req.body;
  try {
    const response = await fetch(
      'https://automate607.app.n8n.cloud/webhook/cle-et-pierre-estimation',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          source: 'cle-et-pierre-estimation',
          timestamp: new Date().toISOString()
        })
      }
    );
    if (!response.ok) throw new Error('Webhook error');
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
}
