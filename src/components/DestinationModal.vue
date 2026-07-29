<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  destination: { type: Object, required: true },
})
const emit = defineEmits(['close'])

const activeImage = ref(props.destination.hero)
const showVideo = ref(false)

function selectImage(src) {
  showVideo.value = false
  activeImage.value = src
}

function onKey(e) {
  if (e.key === 'Escape') emit('close')
}

const formatPrice = (p) => p.toLocaleString('fr-FR') + ' €'

onMounted(() => {
  document.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
})
onUnmounted(() => {
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div class="overlay" @click.self="emit('close')">
      <div class="modal" :style="{ '--accent': destination.accent }" role="dialog" aria-modal="true">
        <button class="close" aria-label="Fermer" @click="emit('close')">✕</button>

        <div class="media">
          <video
            v-if="showVideo"
            :src="destination.video"
            autoplay
            muted
            loop
            playsinline
            class="media-main"
          />
          <img v-else :src="activeImage" :alt="destination.name" class="media-main" />
          <div class="thumbs">
            <button
              v-for="img in destination.gallery"
              :key="img"
              class="thumb"
              :class="{ active: !showVideo && activeImage === img }"
              @click="selectImage(img)"
            >
              <img :src="img" alt="" loading="lazy" />
            </button>
            <button class="thumb thumb-video" :class="{ active: showVideo }" @click="showVideo = true">
              ▶
            </button>
          </div>
        </div>

        <div class="content">
          <p class="epoch">{{ destination.epoch }} — {{ destination.date }}</p>
          <h3>{{ destination.name }}</h3>
          <p class="desc">{{ destination.description }}</p>

          <h4>Moments forts</h4>
          <ul class="highlights">
            <li v-for="h in destination.highlights" :key="h">{{ h }}</li>
          </ul>

          <dl class="facts">
            <div><dt>Durée</dt><dd>{{ destination.duration }}</dd></div>
            <div><dt>Tarif par voyageur</dt><dd>{{ formatPrice(destination.price) }}</dd></div>
            <div><dt>Niveau de risque</dt><dd>{{ destination.danger }}</dd></div>
            <div><dt>Tenue</dt><dd>{{ destination.dress }}</dd></div>
          </dl>

          <a href="#reservation" class="btn btn-solid" @click="emit('close')">Réserver ce voyage</a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(8, 6, 4, 0.8);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 2vh 3vw;
  animation: fade-in 0.3s ease;
}

.modal {
  position: relative;
  width: min(1020px, 100%);
  max-height: 92svh;
  overflow-y: auto;
  background: var(--bg-soft);
  border: 1px solid var(--line);
  border-radius: 20px;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  animation: rise 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes fade-in { from { opacity: 0; } }
@keyframes rise { from { opacity: 0; transform: translateY(26px); } }

.close {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  z-index: 2;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: rgba(13, 11, 9, 0.7);
  color: var(--ink);
  font-size: 0.95rem;
  transition: background 0.25s ease;
}

.close:hover { background: rgba(200, 147, 59, 0.25); }

.media {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  min-height: 100%;
}

.media-main {
  width: 100%;
  flex: 1;
  min-height: 320px;
  object-fit: cover;
}

.thumbs {
  display: flex;
  gap: 0.5rem;
  padding: 0.7rem;
  background: rgba(13, 11, 9, 0.6);
}

.thumb {
  width: 58px;
  height: 42px;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid transparent;
  padding: 0;
  background: var(--bg-card);
  color: var(--gold-soft);
  transition: border-color 0.25s ease;
}

.thumb img { width: 100%; height: 100%; object-fit: cover; }
.thumb.active { border-color: var(--accent); }
.thumb-video { font-size: 0.8rem; }

.content { padding: 2.2rem 2.2rem 2.4rem; }

.epoch {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.72rem;
  color: var(--gold-soft);
  margin-bottom: 0.5rem;
}

.content h3 {
  font-size: 2.2rem;
  margin-bottom: 0.9rem;
}

.desc {
  color: var(--ink-muted);
  font-size: 0.95rem;
  margin-bottom: 1.4rem;
}

.content h4 {
  font-size: 1.15rem;
  color: var(--gold-soft);
  margin-bottom: 0.5rem;
}

.highlights {
  list-style: none;
  margin-bottom: 1.5rem;
}

.highlights li {
  position: relative;
  padding-left: 1.3rem;
  font-size: 0.92rem;
  color: var(--ink-muted);
  margin-bottom: 0.4rem;
}

.highlights li::before {
  content: '✦';
  position: absolute;
  left: 0;
  color: var(--accent);
}

.facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.9rem 1.2rem;
  border-top: 1px solid var(--line);
  padding-top: 1.3rem;
  margin-bottom: 1.8rem;
}

.facts dt {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--ink-muted);
  margin-bottom: 0.15rem;
}

.facts dd {
  font-size: 0.95rem;
  color: var(--ink);
}

@media (max-width: 820px) {
  .modal { grid-template-columns: 1fr; }
  .media { position: static; }
  .media-main { min-height: 220px; max-height: 40svh; }
  .content { padding: 1.6rem 1.4rem 2rem; }
}
</style>
