<script setup>
import { ref } from 'vue'
import { destinations } from '../data/destinations.js'
import DestinationModal from './DestinationModal.vue'

const selected = ref(null)

const formatPrice = (p) => p.toLocaleString('fr-FR') + ' €'
</script>

<template>
  <section id="destinations" class="section">
    <div class="container">
      <div v-reveal>
        <p class="section-label">Nos destinations</p>
        <h2 class="section-title">Trois époques, trois mondes</h2>
        <p class="section-intro">
          Chaque voyage est préparé par nos historiens et encadré par des guides chrono-certifiés.
          Tenues d'époque fournies, assurance paradoxe incluse.
        </p>
      </div>

      <div class="cards">
        <article
          v-for="(d, i) in destinations"
          :key="d.id"
          v-reveal="i * 120"
          class="card"
          :style="{ '--accent': d.accent }"
          @click="selected = d"
        >
          <div class="card-media">
            <img :src="d.card" :alt="d.name" loading="lazy" />
            <span class="card-epoch">{{ d.epoch }}</span>
          </div>
          <div class="card-body">
            <h3>{{ d.name }}</h3>
            <p class="card-tagline">{{ d.tagline }}</p>
            <div class="card-meta">
              <span>{{ d.duration }}</span>
              <span class="card-price">dès {{ formatPrice(d.price) }}</span>
            </div>
            <span class="card-link">Explorer cette époque →</span>
          </div>
        </article>
      </div>
    </div>

    <DestinationModal v-if="selected" :destination="selected" @close="selected = null" />
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr));
  gap: 1.6rem;
}

.card {
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
}

.card:hover {
  transform: translateY(-8px);
  border-color: var(--accent);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
}

.card-media {
  position: relative;
  aspect-ratio: 3 / 2;
  overflow: hidden;
}

.card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.card:hover .card-media img { transform: scale(1.06); }

.card-epoch {
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  background: rgba(13, 11, 9, 0.72);
  backdrop-filter: blur(6px);
  border: 1px solid var(--accent);
  color: var(--gold-soft);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
}

.card-body { padding: 1.5rem 1.6rem 1.7rem; }

.card-body h3 {
  font-size: 1.7rem;
  margin-bottom: 0.35rem;
}

.card-tagline {
  color: var(--ink-muted);
  font-size: 0.92rem;
  margin-bottom: 1.1rem;
  min-height: 2.8em;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 0.85rem;
  color: var(--ink-muted);
  border-top: 1px solid var(--line);
  padding-top: 1rem;
  margin-bottom: 1rem;
}

.card-price {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--gold-soft);
}

.card-link {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--accent, var(--gold));
  filter: brightness(1.25);
}
</style>
