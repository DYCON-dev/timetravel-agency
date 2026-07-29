import { ref } from 'vue'

// Réponses de secours si l'API est indisponible (mode hors-ligne / quota atteint)
const FALLBACK_INTRO =
  "Je rencontre un petit paradoxe temporel avec mes serveurs… En attendant, voici l'essentiel : "

const FALLBACK_ANSWERS = [
  {
    match: /paris|1889|eiffel|belle.?époque|exposition/i,
    text: "Paris 1889, c'est la Belle Époque à son apogée : l'Exposition Universelle, la Tour Eiffel toute neuve, les bals de Montmartre. 3 jours / 2 nuits pour 12 900 €, tenue d'époque fournie. Notre destination la plus élégante !",
  },
  {
    match: /crétacé|dino|t.?rex|préhistoire|65/i,
    text: "Le Crétacé −65M est notre aventure la plus intense : safari blindé parmi les tyrannosaures, nuit sous dôme panoramique en pleine jungle préhistorique. 4 jours / 3 nuits, 24 900 €, encadrement renforcé garanti.",
  },
  {
    match: /florence|1504|renaissance|david|michel|médicis/i,
    text: "Florence 1504 : le David de Michel-Ange vient d'être dévoilé, Léonard de Vinci travaille à deux rues. 3 jours / 2 nuits pour 14 900 €, costume florentin fourni. Le paradis des amoureux d'art.",
  },
  {
    match: /prix|tarif|coût|cher|€|euro/i,
    text: "Nos tarifs par voyageur : Paris 1889 à 12 900 €, Florence 1504 à 14 900 €, Crétacé −65M à 24 900 €. Tenues d'époque, assurance paradoxe temporel et accompagnement inclus. −10 % dès 4 voyageurs !",
  },
  {
    match: /danger|risque|sécurité|sûr/i,
    text: "La sécurité est notre priorité absolue : Paris et Florence sont classées risque faible ; le Crétacé est plus intense mais nos véhicules blindés et guides chrono-certifiés n'ont jamais perdu un voyageur. Assurance paradoxe incluse.",
  },
  {
    match: /réserv|book|date|partir/i,
    text: "Pour réserver, direction le formulaire en bas de page : choisissez votre destination, vos dates et le nombre de voyageurs. Confirmation immédiate, départ depuis notre terminal temporel parisien.",
  },
]

const FALLBACK_DEFAULT =
  "Je suis Chronos, votre conseiller temporel. Nous proposons trois destinations : Paris 1889 (élégance Belle Époque), le Crétacé −65M (aventure parmi les dinosaures) et Florence 1504 (apogée de la Renaissance). Laquelle vous fait rêver ?"

function fallbackReply(userText) {
  const hit = FALLBACK_ANSWERS.find((a) => a.match.test(userText))
  return FALLBACK_INTRO + (hit ? hit.text : FALLBACK_DEFAULT)
}

export function useChat() {
  const messages = ref([
    {
      role: 'assistant',
      content:
        "Bienvenue chez TimeTravel Agency ! Je suis Chronos, votre conseiller temporel. Une époque en tête, ou besoin d'inspiration ?",
    },
  ])
  const isLoading = ref(false)

  async function send(text) {
    const trimmed = text.trim()
    if (!trimmed || isLoading.value) return
    messages.value.push({ role: 'user', content: trimmed })
    isLoading.value = true
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: messages.value.map(({ role, content }) => ({ role, content })) }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      messages.value.push({ role: 'assistant', content: data.reply || fallbackReply(trimmed) })
    } catch {
      messages.value.push({ role: 'assistant', content: fallbackReply(trimmed) })
    } finally {
      isLoading.value = false
    }
  }

  return { messages, isLoading, send }
}
