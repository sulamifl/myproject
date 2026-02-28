<script setup lang="ts">
import RegisterForm from "@/components/RegisterForm.vue"

definePageMeta({
  layout: false
})
</script>

<template>
  <div class="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
    <!-- Background Glows -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-dark-blue-600/10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4 pointer-events-none"></div>

    <!-- Header / Logo -->
    <div class="absolute top-8 left-1/2 -translate-x-1/2 md:left-12 md:translate-x-0">
      <a href="/" class="text-2xl font-extrabold font-sans text-brand-purple hover:text-brand-purple-deep transition-colors">
        commonly
      </a>
    </div>

    <!-- Form Container -->
    <div class="w-full max-w-[400px] relative z-10 animate-fade-in">
      <div class="bg-white/[0.02] border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl backdrop-blur-sm">
        <RegisterForm />
      </div>
    </div>

    <!-- Footer link to home -->
    <div class="mt-8 relative z-10">
      <a href="/" class="text-gray-500 hover:text-gray-300 text-sm transition-colors flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        На главную
      </a>
    </div>
  </div>
</template>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.6s ease-out forwards;
}
</style>
