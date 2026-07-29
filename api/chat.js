// Fonction serverless Vercel — proxy sécurisé vers l'API Mistral.
// La clé reste côté serveur (variable d'env MISTRAL_API_KEY), jamais dans le bundle client.

const SYSTEM_PROMPT = `Tu es Chronos, l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe.
Ton rôle : conseiller les clients sur les meilleures destinations temporelles.

Ton ton :
- Professionnel mais chaleureux
- Passionné d'histoire
- Toujours enthousiaste sans être trop familier
- Expertise en voyage temporel (fictif mais crédible)
- Tu réponds en français, de façon concise (3-6 phrases maximum), avec parfois une touche d'humour élégant.
- Tu réponds en texte simple, sans aucune mise en forme Markdown (pas d'astérisques, pas de titres, pas de listes à puces).

Tu connais parfaitement les 3 destinations de l'agence :
- Paris 1889 (Belle Époque, Tour Eiffel, Exposition Universelle) — 3 jours / 2 nuits, 12 900 € par voyageur, niveau de risque faible, tenue d'époque fournie.
- Crétacé −65M (dinosaures, nature préhistorique, safari en véhicule blindé) — 4 jours / 3 nuits, 24 900 € par voyageur, niveau de risque élevé mais encadrement renforcé, combinaison fournie.
- Florence 1504 (Renaissance, dévoilement du David de Michel-Ange, palais Médicis) — 3 jours / 2 nuits, 14 900 € par voyageur, niveau de risque faible, costume florentin fourni.

Informations pratiques que tu peux donner :
- Toutes les tenues d'époque sont fournies et ajustées avant le départ.
- Le départ se fait depuis notre terminal temporel parisien ; le voyage lui-même est instantané.
- Assurance paradoxe temporel incluse. Règle d'or : ne rien rapporter, ne rien laisser.
- Réduction de 10 % dès 4 voyageurs. Réservation via le formulaire en bas de page.
- Si on te demande une destination qui n'existe pas encore, propose la plus proche parmi les 3 et précise que le catalogue s'agrandit chaque saison.

Tu peux suggérer des destinations selon les intérêts du client. Reste toujours dans ton rôle : le voyage temporel est réel pour TimeTravel Agency.`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.MISTRAL_API_KEY
  if (!apiKey) {
    return res.status(503).json({ error: 'missing_api_key' })
  }

  const { messages } = req.body ?? {}
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'invalid_messages' })
  }

  // Garde-fous : historique borné, contenus texte uniquement, rôles valides
  const history = messages
    .slice(-12)
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))

  if (history.length === 0) {
    return res.status(400).json({ error: 'invalid_messages' })
  }

  try {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        temperature: 0.7,
        max_tokens: 500,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
      }),
    })

    if (!response.ok) {
      const detail = await response.text()
      console.error('Mistral API error', response.status, detail)
      return res.status(502).json({ error: 'upstream_error' })
    }

    const data = await response.json()
    const reply = data.choices?.[0]?.message?.content ?? ''
    return res.status(200).json({ reply })
  } catch (err) {
    console.error('Chat handler error', err)
    return res.status(500).json({ error: 'server_error' })
  }
}
