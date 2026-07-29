<script setup>
import { ref, nextTick, watch } from 'vue'
import { useChat } from '../composables/useChat.js'

const open = ref(false)
const draft = ref('')
const body = ref(null)
const { messages, isLoading, send } = useChat()

const suggestions = [
  'Quelle destination pour un amateur d’art ?',
  'Le Crétacé est-il dangereux ?',
  'Quels sont vos tarifs ?',
]

async function submit() {
  const text = draft.value
  draft.value = ''
  await send(text)
}

function ask(text) {
  send(text)
}

watch(
  () => [messages.value.length, isLoading.value, open.value],
  async () => {
    await nextTick()
    if (body.value) body.value.scrollTop = body.value.scrollHeight
  }
)
</script>

<template>
  <div class="chat-root">
    <transition name="chat-pop">
      <div v-if="open" class="chat-window" role="dialog" aria-label="Assistant TimeTravel">
        <header class="chat-header">
          <div class="chat-avatar">⏳</div>
          <div>
            <p class="chat-name">Chronos</p>
            <p class="chat-status"><span class="dot" /> Conseiller temporel en ligne</p>
          </div>
          <button class="chat-close" aria-label="Fermer le chat" @click="open = false">✕</button>
        </header>

        <div ref="body" class="chat-body">
          <div v-for="(m, i) in messages" :key="i" class="bubble" :class="m.role">
            {{ m.content }}
          </div>
          <div v-if="isLoading" class="bubble assistant typing">
            <span /><span /><span />
          </div>
          <div v-if="messages.length === 1" class="chat-suggestions">
            <button v-for="s in suggestions" :key="s" @click="ask(s)">{{ s }}</button>
          </div>
        </div>

        <form class="chat-input" @submit.prevent="submit">
          <input
            v-model="draft"
            type="text"
            placeholder="Posez-moi vos questions sur les voyages temporels…"
            :disabled="isLoading"
          />
          <button type="submit" :disabled="isLoading || !draft.trim()" aria-label="Envoyer">➤</button>
        </form>
      </div>
    </transition>

    <button class="chat-fab" :class="{ open }" aria-label="Ouvrir le chat" @click="open = !open">
      <span v-if="!open">💬</span>
      <span v-else>✕</span>
    </button>
  </div>
</template>

<style scoped>
.chat-root {
  position: fixed;
  right: clamp(1rem, 3vw, 1.8rem);
  bottom: clamp(1rem, 3vw, 1.8rem);
  z-index: 80;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.9rem;
}

.chat-fab {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  border: 1px solid var(--gold);
  background: var(--gold);
  font-size: 1.45rem;
  display: grid;
  place-items: center;
  box-shadow: 0 10px 30px rgba(200, 147, 59, 0.4);
  transition: transform 0.25s ease, background 0.25s ease;
}

.chat-fab:hover { transform: scale(1.07); }

.chat-fab.open {
  background: var(--bg-card);
  color: var(--gold-soft);
  font-size: 1.1rem;
}

.chat-window {
  width: min(380px, calc(100vw - 2rem));
  height: min(540px, 72svh);
  display: flex;
  flex-direction: column;
  background: var(--bg-soft);
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55);
}

.chat-pop-enter-active, .chat-pop-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.chat-pop-enter-from, .chat-pop-leave-to { opacity: 0; transform: translateY(16px) scale(0.97); }

.chat-header {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.95rem 1.1rem;
  background: var(--bg-card);
  border-bottom: 1px solid var(--line);
}

.chat-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(200, 147, 59, 0.18);
  border: 1px solid var(--gold);
  display: grid;
  place-items: center;
  font-size: 1.15rem;
}

.chat-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.05rem;
  line-height: 1.2;
}

.chat-status {
  font-size: 0.72rem;
  color: var(--ink-muted);
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6fbf73;
}

.chat-close {
  margin-left: auto;
  background: none;
  border: none;
  color: var(--ink-muted);
  font-size: 0.9rem;
  padding: 0.4rem;
}

.chat-body {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.bubble {
  max-width: 85%;
  padding: 0.7rem 0.95rem;
  border-radius: 14px;
  font-size: 0.9rem;
  line-height: 1.5;
  white-space: pre-wrap;
  animation: bubble-in 0.3s ease;
}

@keyframes bubble-in { from { opacity: 0; transform: translateY(8px); } }

.bubble.assistant {
  align-self: flex-start;
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-bottom-left-radius: 4px;
}

.bubble.user {
  align-self: flex-end;
  background: rgba(200, 147, 59, 0.22);
  border: 1px solid rgba(200, 147, 59, 0.4);
  border-bottom-right-radius: 4px;
}

.typing {
  display: inline-flex;
  gap: 5px;
  align-items: center;
  padding: 0.85rem 1rem;
}

.typing span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold-soft);
  animation: typing 1s infinite ease-in-out;
}

.typing span:nth-child(2) { animation-delay: 0.15s; }
.typing span:nth-child(3) { animation-delay: 0.3s; }

@keyframes typing {
  0%, 100% { opacity: 0.35; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-4px); }
}

.chat-suggestions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
  margin-top: 0.4rem;
}

.chat-suggestions button {
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--gold-soft);
  font-size: 0.8rem;
  transition: background 0.25s ease, border-color 0.25s ease;
}

.chat-suggestions button:hover {
  background: rgba(200, 147, 59, 0.12);
  border-color: var(--gold);
}

.chat-input {
  display: flex;
  gap: 0.6rem;
  padding: 0.8rem;
  border-top: 1px solid var(--line);
  background: var(--bg-card);
}

.chat-input input {
  flex: 1;
  padding: 0.7rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg-soft);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 0.88rem;
}

.chat-input input:focus {
  outline: none;
  border-color: var(--gold);
}

.chat-input button {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: var(--gold);
  color: #16120a;
  font-size: 0.95rem;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.chat-input button:disabled { opacity: 0.45; }
.chat-input button:not(:disabled):hover { transform: scale(1.08); }
</style>
