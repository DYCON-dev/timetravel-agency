<script setup>
import TheHeader from './components/TheHeader.vue'
import HeroSection from './components/HeroSection.vue'
import DestinationsSection from './components/DestinationsSection.vue'
import QuizSection from './components/QuizSection.vue'
import BookingSection from './components/BookingSection.vue'
import TheFooter from './components/TheFooter.vue'
import ChatWidget from './components/ChatWidget.vue'
</script>

<template>
  <TheHeader />
  <main>
    <HeroSection />
    <DestinationsSection />
    <QuizSection />
    <BookingSection />
  </main>
  <TheFooter />
  <ChatWidget />
</template>
