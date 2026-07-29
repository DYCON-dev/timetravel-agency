<script setup>
import { ref, onMounted } from 'vue'

const loaded = ref(false)
onMounted(() => {
  // Laisse le premier rendu se peindre avant de lancer les animations d'entrée
  requestAnimationFrame(() => (loaded.value = true))
})
</script>

<template>
  <section class="hero">
    <video
      class="hero-video"
      src="/video/paris.mp4"
      poster="/img/paris-P1.jpg"
      autoplay
      muted
      loop
      playsinline
    />
    <div class="hero-veil" />
    <div class="container hero-content" :class="{ loaded }">
      <p class="hero-kicker">Agence de voyage temporel — depuis 2081</p>
      <h1 class="hero-title">
        <span class="line"><span>Explorez l'histoire,</span></span>
        <span class="line"><span><em>réinventée.</em></span></span>
      </h1>
      <p class="hero-sub">
        Paris 1889, le Crétacé sauvage, Florence à l'apogée de la Renaissance.
        Trois époques, un seul billet : le vôtre.
      </p>
      <div class="hero-cta">
        <a href="#destinations" class="btn btn-solid">Découvrir les destinations</a>
        <a href="#quiz" class="btn btn-ghost">Trouver mon époque</a>
      </div>
    </div>
    <a href="#destinations" class="hero-scroll" aria-label="Faire défiler">
      <span class="mouse"><span class="wheel" /></span>
    </a>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(13, 11, 9, 0.55), rgba(13, 11, 9, 0.25) 45%, var(--bg) 96%),
    radial-gradient(ellipse at 30% 60%, rgba(13, 11, 9, 0.5), transparent 60%);
}

.hero-content {
  position: relative;
  z-index: 1;
  padding-top: 4rem;
}

.hero-kicker {
  text-transform: uppercase;
  letter-spacing: 0.32em;
  font-size: 0.75rem;
  color: var(--gold-soft);
  margin-bottom: 1.4rem;
  opacity: 0;
  transition: opacity 0.8s ease 0.15s;
}

.hero-title {
  font-size: clamp(2.6rem, 7.5vw, 5.4rem);
  font-weight: 600;
  margin-bottom: 1.4rem;
}

.hero-title em {
  font-style: italic;
  color: var(--gold-soft);
}

.hero-title .line {
  display: block;
  overflow: hidden;
}

.hero-title .line > span {
  display: block;
  transform: translateY(110%);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.hero-title .line:nth-child(2) > span { transition-delay: 0.12s; }

.hero-sub {
  max-width: 34rem;
  color: var(--ink-muted);
  font-size: 1.05rem;
  margin-bottom: 2.2rem;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.8s ease 0.45s, transform 0.8s ease 0.45s;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s;
}

.hero-content.loaded .hero-kicker,
.hero-content.loaded .hero-sub,
.hero-content.loaded .hero-cta {
  opacity: 1;
  transform: none;
}

.hero-content.loaded .hero-title .line > span {
  transform: none;
}

.hero-scroll {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
}

.mouse {
  display: block;
  width: 24px;
  height: 38px;
  border: 1.5px solid var(--ink-muted);
  border-radius: 14px;
  position: relative;
}

.wheel {
  position: absolute;
  top: 7px;
  left: 50%;
  width: 3px;
  height: 7px;
  margin-left: -1.5px;
  border-radius: 2px;
  background: var(--gold-soft);
  animation: scroll-hint 1.8s ease-in-out infinite;
}

@keyframes scroll-hint {
  0% { opacity: 1; transform: translateY(0); }
  70% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 0; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .hero-title .line > span, .hero-sub, .hero-cta, .hero-kicker {
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
}
</style>
