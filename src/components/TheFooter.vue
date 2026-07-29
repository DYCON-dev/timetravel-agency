<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <p class="footer-logo">⏳ TimeTravel <em>Agency</em></p>
        <p class="footer-tag">Le temps est votre destination.</p>
      </div>
      <nav class="footer-nav">
        <a href="#destinations">Destinations</a>
        <a href="#quiz">Quiz</a>
        <a href="#reservation">Réservation</a>
      </nav>
      <p class="footer-note">
        Projet pédagogique M1/M2 Digital & IA — {{ year }}.<br />
        Visuels et vidéos générés par IA (Session 1) · Chatbot propulsé par Mistral AI.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--line);
  padding: 2.8rem 0;
  background: var(--bg-soft);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: flex-start;
  justify-content: space-between;
}

.footer-logo {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
}

.footer-logo em {
  font-style: italic;
  font-weight: 400;
  color: var(--gold-soft);
}

.footer-tag {
  color: var(--ink-muted);
  font-size: 0.85rem;
}

.footer-nav {
  display: flex;
  gap: 1.5rem;
}

.footer-nav a {
  color: var(--ink-muted);
  text-decoration: none;
  font-size: 0.85rem;
  transition: color 0.25s ease;
}

.footer-nav a:hover { color: var(--gold-soft); }

.footer-note {
  color: var(--ink-muted);
  font-size: 0.75rem;
  text-align: right;
  max-width: 320px;
}

@media (max-width: 700px) {
  .footer-inner { flex-direction: column; }
  .footer-note { text-align: left; }
}
</style>
