<script setup>
import { ref, computed } from 'vue'
import { destinations } from '../data/destinations.js'

const form = ref({
  destination: '',
  name: '',
  email: '',
  date: '',
  travelers: 2,
})
const errors = ref({})
const confirmed = ref(false)

const selectedDest = computed(() => destinations.find((d) => d.id === form.value.destination))

const total = computed(() => {
  if (!selectedDest.value) return 0
  const base = selectedDest.value.price * form.value.travelers
  return form.value.travelers >= 4 ? Math.round(base * 0.9) : base
})

const minDate = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10)

function validate() {
  const e = {}
  if (!form.value.destination) e.destination = 'Choisissez une destination'
  if (form.value.name.trim().length < 2) e.name = 'Votre nom est requis'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) e.email = 'Adresse e-mail invalide'
  if (!form.value.date) e.date = 'Choisissez une date de départ'
  else if (form.value.date < minDate) e.date = 'Prévoyez au moins 7 jours pour préparer vos tenues'
  if (form.value.travelers < 1 || form.value.travelers > 12) e.travelers = 'Entre 1 et 12 voyageurs'
  errors.value = e
  return Object.keys(e).length === 0
}

function submit() {
  if (validate()) confirmed.value = true
}

function reset() {
  confirmed.value = false
  form.value = { destination: '', name: '', email: '', date: '', travelers: 2 }
  errors.value = {}
}

const formatPrice = (p) => p.toLocaleString('fr-FR') + ' €'
const bookingRef = computed(
  () => 'TT-' + (form.value.name + form.value.date).split('').reduce((a, c) => a + c.charCodeAt(0), 7919).toString(16).toUpperCase()
)
</script>

<template>
  <section id="reservation" class="section">
    <div class="container booking">
      <div v-reveal class="booking-intro">
        <p class="section-label">Réservation</p>
        <h2 class="section-title">Votre billet pour l'histoire</h2>
        <p class="section-intro">
          Réservez en deux minutes. Confirmation immédiate, préparation des tenues et briefing
          temporel inclus. Réduction de 10 % dès 4 voyageurs.
        </p>
        <ul class="assurances">
          <li>✦ Assurance paradoxe temporel incluse</li>
          <li>✦ Annulation gratuite jusqu'à 48 h avant le départ</li>
          <li>✦ Guides chrono-certifiés sur toutes les destinations</li>
        </ul>
      </div>

      <div v-reveal="120" class="booking-panel">
        <form v-if="!confirmed" class="form" novalidate @submit.prevent="submit">
          <div class="field">
            <label for="b-dest">Destination</label>
            <select id="b-dest" v-model="form.destination">
              <option value="" disabled>Choisir une époque…</option>
              <option v-for="d in destinations" :key="d.id" :value="d.id">
                {{ d.name }} — {{ formatPrice(d.price) }} / voyageur
              </option>
            </select>
            <p v-if="errors.destination" class="error">{{ errors.destination }}</p>
          </div>

          <div class="row">
            <div class="field">
              <label for="b-name">Nom complet</label>
              <input id="b-name" v-model="form.name" type="text" placeholder="Amélie Verne" />
              <p v-if="errors.name" class="error">{{ errors.name }}</p>
            </div>
            <div class="field">
              <label for="b-email">E-mail</label>
              <input id="b-email" v-model="form.email" type="email" placeholder="amelie@exemple.fr" />
              <p v-if="errors.email" class="error">{{ errors.email }}</p>
            </div>
          </div>

          <div class="row">
            <div class="field">
              <label for="b-date">Date de départ</label>
              <input id="b-date" v-model="form.date" type="date" :min="minDate" />
              <p v-if="errors.date" class="error">{{ errors.date }}</p>
            </div>
            <div class="field">
              <label for="b-travelers">Voyageurs</label>
              <input id="b-travelers" v-model.number="form.travelers" type="number" min="1" max="12" />
              <p v-if="errors.travelers" class="error">{{ errors.travelers }}</p>
            </div>
          </div>

          <div v-if="selectedDest" class="total">
            <span>Total estimé
              <em v-if="form.travelers >= 4">(−10 % groupe appliqué)</em>
            </span>
            <strong>{{ formatPrice(total) }}</strong>
          </div>

          <button type="submit" class="btn btn-solid submit">Confirmer ma réservation</button>
        </form>

        <div v-else class="ticket">
          <p class="ticket-kicker">Réservation confirmée</p>
          <h3>Bon voyage, {{ form.name.split(' ')[0] }} !</h3>
          <div class="ticket-card">
            <div class="ticket-row"><span>Référence</span><strong>{{ bookingRef }}</strong></div>
            <div class="ticket-row"><span>Destination</span><strong>{{ selectedDest.name }}</strong></div>
            <div class="ticket-row"><span>Départ</span><strong>{{ new Date(form.date + 'T00:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) }}</strong></div>
            <div class="ticket-row"><span>Voyageurs</span><strong>{{ form.travelers }}</strong></div>
            <div class="ticket-row total-row"><span>Total</span><strong>{{ formatPrice(total) }}</strong></div>
          </div>
          <p class="ticket-note">
            Un e-mail de confirmation (fictif !) part vers {{ form.email }}. Rendez-vous au terminal
            temporel 30 minutes avant le départ pour l'ajustement de votre tenue d'époque.
          </p>
          <button class="btn btn-ghost" @click="reset">Nouvelle réservation</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.booking {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: start;
}

.assurances {
  list-style: none;
  color: var(--ink-muted);
  font-size: 0.92rem;
  display: grid;
  gap: 0.5rem;
}

.booking-panel {
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 2rem clamp(1.3rem, 3vw, 2.2rem);
}

.form { display: grid; gap: 1.2rem; }

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
}

.field label {
  display: block;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--ink-muted);
  margin-bottom: 0.45rem;
}

.field input,
.field select {
  width: 100%;
  padding: 0.8rem 1rem;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--bg-soft);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 0.95rem;
  transition: border-color 0.25s ease;
  color-scheme: dark;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--gold);
}

.error {
  color: #e08a6a;
  font-size: 0.8rem;
  margin-top: 0.35rem;
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-top: 1px solid var(--line);
  padding-top: 1.1rem;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

.total em {
  font-style: normal;
  color: var(--gold-soft);
  font-size: 0.8rem;
}

.total strong {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--gold-soft);
}

.submit { justify-content: center; }

.ticket { text-align: center; animation: ticket-in 0.5s ease; }

@keyframes ticket-in { from { opacity: 0; transform: scale(0.96); } }

.ticket-kicker {
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: 0.72rem;
  color: var(--gold-soft);
  margin-bottom: 0.4rem;
}

.ticket h3 { font-size: 1.9rem; margin-bottom: 1.3rem; }

.ticket-card {
  border: 1px dashed var(--gold);
  border-radius: 14px;
  padding: 1.3rem 1.5rem;
  margin-bottom: 1.2rem;
  display: grid;
  gap: 0.65rem;
}

.ticket-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.92rem;
  color: var(--ink-muted);
}

.ticket-row strong { color: var(--ink); font-weight: 500; }
.total-row { border-top: 1px solid var(--line); padding-top: 0.65rem; }
.total-row strong { color: var(--gold-soft); font-family: var(--font-display); font-size: 1.2rem; }

.ticket-note {
  font-size: 0.85rem;
  color: var(--ink-muted);
  margin-bottom: 1.3rem;
}

@media (max-width: 880px) {
  .booking { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  .row { grid-template-columns: 1fr; }
}
</style>
