import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const FRUITFY_API_TOKEN = process.env.FRUITFY_API_TOKEN;
  const FRUITFY_STORE_ID = process.env.FRUITFY_STORE_ID;

  if (!FRUITFY_API_TOKEN || !FRUITFY_STORE_ID) {
    return res.status(500).json({ success: false, message: 'Credenciais da API não configuradas.' });
  }

  try {
    const response = await fetch('https://api.fruitfy.io/api/pix/charge', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${FRUITFY_API_TOKEN}`,
        'Store-Id': FRUITFY_STORE_ID,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Accept-Language': 'pt_BR',
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error: any) {
    console.error('[Fruitfy] Erro ao criar cobrança PIX:', error);
    return res.status(500).json({ success: false, message: 'Erro ao comunicar com a API Fruitfy.' });
  }
}
