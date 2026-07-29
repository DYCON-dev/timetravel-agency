<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)
const audio = ref(null)
const playing = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function toggleAudio() {
  if (!audio.value) {
    audio.value = new Audio('/audio/ambiance.mp3')
    audio.value.loop = true
    audio.value.volume = 0.35
  }
  if (playing.value) {
    audio.value.pause()
  } else {
    audio.value.play().catch(() => {})
  }
  playing.value = !playing.value
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  audio.value?.pause()
})
</script>

<template>
  <header class="header" :class="{ scrolled }">
    <div class="container header-inner">
      <a href="#" class="logo" @click="closeMenu">
        <span class="logo-mark">⏳</span>
        <span class="logo-text">TimeTravel <em>Agency</em></span>
      </a>
      <nav class="nav" :class="{ open: menuOpen }">
        <a href="#destinations" @click="closeMenu">Destinations</a>
        <a href="#quiz" @click="closeMenu">Quelle époque pour vous ?</a>
        <a href="#reservation" @click="closeMenu">Réservation</a>
      </nav>
      <div class="header-actions">
        <button
          class="audio-toggle"
          :class="{ on: playing }"
          :aria-label="playing ? 'Couper la musique d’ambiance' : 'Jouer la musique d’ambiance'"
          @click="toggleAudio"
        >
          <span v-for="n in 4" :key="n" class="bar" :style="{ animationDelay: `${n * 0.12}s` }" />
        </button>
        <button class="burger" aria-label="Menu" @click="menuOpen = !menuOpen">
          <span /><span /><span />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  padding: 1.1rem 0;
  transition: background 0.35s ease, padding 0.35s ease, box-shadow 0.35s ease;
}

.header.scrolled {
  padding: 0.65rem 0;
  background: rgba(13, 11, 9, 0.88);
  backdrop-filter: blur(14px);
  box-shadow: 0 1px 0 var(--line);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: var(--ink);
}

.logo-mark { font-size: 1.3rem; }

.logo-text {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.logo-text em {
  font-style: italic;
  font-weight: 400;
  color: var(--gold-soft);
}

.nav {
  display: flex;
  gap: 2rem;
}

.nav a {
  color: var(--ink-muted);
  text-decoration: none;
  font-size: 0.9rem;
  letter-spacing: 0.05em;
  transition: color 0.25s ease;
}

.nav a:hover { color: var(--gold-soft); }

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.audio-toggle {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 20px;
  padding: 0 4px;
  background: none;
  border: none;
}

.audio-toggle .bar {
  width: 3px;
  height: 6px;
  border-radius: 2px;
  background: var(--ink-muted);
  transition: background 0.25s ease;
}

.audio-toggle.on .bar {
  background: var(--gold);
  animation: equalize 0.9s ease-in-out infinite alternate;
}

@keyframes equalize {
  from { height: 5px; }
  to { height: 18px; }
}

.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 4px;
}

.burger span {
  width: 22px;
  height: 2px;
  background: var(--ink);
  border-radius: 2px;
}

@media (max-width: 760px) {
  .burger { display: flex; }

  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    background: rgba(13, 11, 9, 0.97);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--line);
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.35s ease;
  }

  .nav.open { max-height: 240px; }

  .nav a {
    padding: 1rem 4vw;
    border-top: 1px solid rgba(200, 147, 59, 0.12);
  }
}
</style>
