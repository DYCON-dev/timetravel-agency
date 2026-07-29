<script setup>
import { ref, computed } from 'vue'
import { destinations, quizQuestions } from '../data/destinations.js'

const step = ref(0)
const answers = ref([])
const result = ref(null)
const aiText = ref('')
const loadingAi = ref(false)

const progress = computed(() => (step.value / quizQuestions.length) * 100)

const FALLBACK_TEXTS = {
  paris:
    "Votre profil respire l'élégance et la curiosité pour le monde moderne : Paris 1889 est fait pour vous. Entre l'Exposition Universelle, la Tour Eiffel naissante et les bals de Montmartre, vous vivrez la Belle Époque comme si vous y étiez née.",
  cretace:
    "Vous cherchez le frisson et la nature à l'état pur : cap sur le Crétacé −65M. Safari parmi les tyrannosaures, nuits sous dôme au cœur de la jungle préhistorique — l'aventure la plus intense de notre catalogue, en toute sécurité.",
  florence:
    "L'art, la beauté, l'histoire qui se fait sous vos yeux : Florence 1504 vous attend. Vous assisterez au dévoilement du David de Michel-Ange et flânerez dans les palais Médicis, au moment exact où la Renaissance atteint son sommet.",
}

function choose(option) {
  answers.value[step.value] = option
  if (step.value < quizQuestions.length - 1) {
    step.value++
  } else {
    computeResult()
  }
}

function computeResult() {
  const totals = { paris: 0, cretace: 0, florence: 0 }
  for (const a of answers.value) {
    for (const [id, pts] of Object.entries(a.scores)) totals[id] += pts
  }
  const bestId = Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0]
  result.value = destinations.find((d) => d.id === bestId)
  fetchAiExplanation(bestId)
}

async function fetchAiExplanation(bestId) {
  loadingAi.value = true
  aiText.value = ''
  const picks = answers.value.map((a, i) => `${quizQuestions[i].question} → ${a.label}`).join(' ; ')
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [
          {
            role: 'user',
            content: `Un client vient de répondre à notre quiz de personnalisation : ${picks}. Notre algorithme lui recommande ${result.value.name}. Rédige pour lui une recommandation personnalisée et enthousiaste (4 phrases max) qui relie SES réponses à cette destination. Adresse-toi directement à lui, sans formule d'introduction ni salutation.`,
          },
        ],
      }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    aiText.value = data.reply || FALLBACK_TEXTS[bestId]
  } catch {
    aiText.value = FALLBACK_TEXTS[bestId]
  } finally {
    loadingAi.value = false
  }
}

function restart() {
  step.value = 0
  answers.value = []
  result.value = null
  aiText.value = ''
}
</script>

<template>
  <section id="quiz" class="section quiz-section">
    <div class="container">
      <div v-reveal>
        <p class="section-label">Personnalisation</p>
        <h2 class="section-title">Quelle époque est faite pour vous ?</h2>
        <p class="section-intro">
          Quatre questions, et notre intelligence artificielle compose votre recommandation sur mesure.
        </p>
      </div>

      <div v-reveal class="quiz-card">
        <template v-if="!result">
          <div class="progress"><span :style="{ width: progress + '%' }" /></div>
          <transition name="slide" mode="out-in">
            <div :key="step" class="question-block">
              <p class="question-count">Question {{ step + 1 }} / {{ quizQuestions.length }}</p>
              <h3 class="question">{{ quizQuestions[step].question }}</h3>
              <div class="options">
                <button
                  v-for="opt in quizQuestions[step].options"
                  :key="opt.label"
                  class="option"
                  @click="choose(opt)"
                >
                  {{ opt.label }}
                </button>
              </div>
            </div>
          </transition>
        </template>

        <template v-else>
          <div class="result">
            <div class="result-media">
              <img :src="result.card" :alt="result.name" />
            </div>
            <div class="result-body">
              <p class="result-kicker">Votre destination idéale</p>
              <h3>{{ result.name }}</h3>
              <p v-if="loadingAi" class="result-ai loading">
                <span class="dots"><i /><i /><i /></span>
                Chronos compose votre recommandation…
              </p>
              <p v-else class="result-ai">{{ aiText }}</p>
              <div class="result-actions">
                <a href="#reservation" class="btn btn-solid">Réserver {{ result.name }}</a>
                <button class="btn btn-ghost" @click="restart">Refaire le quiz</button>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quiz-section {
  background: var(--bg-soft);
  border-block: 1px solid var(--line);
}

.quiz-card {
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 2.4rem clamp(1.4rem, 4vw, 3rem);
  max-width: 780px;
}

.progress {
  height: 3px;
  border-radius: 2px;
  background: rgba(200, 147, 59, 0.15);
  margin-bottom: 2rem;
  overflow: hidden;
}

.progress span {
  display: block;
  height: 100%;
  background: var(--gold);
  transition: width 0.4s ease;
}

.question-count {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--gold-soft);
  margin-bottom: 0.6rem;
}

.question {
  font-size: 1.7rem;
  margin-bottom: 1.6rem;
}

.options {
  display: grid;
  gap: 0.8rem;
}

.option {
  text-align: left;
  padding: 1.05rem 1.3rem;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: var(--bg-soft);
  color: var(--ink);
  font-size: 0.98rem;
  transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
}

.option:hover {
  border-color: var(--gold);
  background: rgba(200, 147, 59, 0.1);
  transform: translateX(6px);
}

.slide-enter-active, .slide-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.slide-enter-from { opacity: 0; transform: translateX(28px); }
.slide-leave-to { opacity: 0; transform: translateX(-28px); }

.result {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 1.8rem;
  align-items: center;
  animation: result-in 0.5s ease;
}

@keyframes result-in { from { opacity: 0; transform: scale(0.97); } }

.result-media {
  border-radius: 14px;
  overflow: hidden;
  aspect-ratio: 1;
}

.result-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.result-kicker {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  color: var(--gold-soft);
  margin-bottom: 0.3rem;
}

.result-body h3 {
  font-size: 2rem;
  margin-bottom: 0.7rem;
}

.result-ai {
  color: var(--ink-muted);
  font-size: 0.95rem;
  margin-bottom: 1.4rem;
  min-height: 3em;
}

.result-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.dots {
  display: inline-flex;
  gap: 4px;
  margin-right: 6px;
}

.dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--gold);
  animation: bounce 1s infinite ease-in-out;
}

.dots i:nth-child(2) { animation-delay: 0.15s; }
.dots i:nth-child(3) { animation-delay: 0.3s; }

@keyframes bounce {
  0%, 100% { transform: translateY(0); opacity: 0.5; }
  50% { transform: translateY(-5px); opacity: 1; }
}

@media (max-width: 640px) {
  .result { grid-template-columns: 1fr; }
  .result-media { aspect-ratio: 3 / 2; }
}
</style>
