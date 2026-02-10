<script setup lang="ts">



useHead({
  title: 'MathAI — Подготовка к экзаменам по математике',
  meta: [
    { name: 'description', content: 'Умная AI-платформа для школьников. Повторяй математику, решай задачи и готовься к экзаменам быстро.' }
  ]
})
</script>

<template>
  <div class="min-h-screen bg-white font-sans text-gray-900 selection:bg-bay-of-many-100 pb-20 relative overflow-x-hidden">
    <!-- HEADER -->
    <!-- HEADER -->
    <nav class="w-full py-8 flex items-center justify-center relative z-50">
      <!-- Left: Logo -->
      <div class="absolute left-12 md:left-32 text-2xl font-bold tracking-tight text-gray-900">commonly</div>
      
      <!-- Right: Auth Buttons -->
      <div class="absolute right-8 md:right-24 flex items-center gap-4">
        <button class="text-gray-900 hover:text-bay-of-many-600 font-medium transition-colors">
          Log in
        </button>
        <button class="bg-bay-of-many-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-bay-of-many-700 transition-colors">
          Sign up
        </button>
      </div>
      
      <!-- Menu (Center) -->
      <div class="hidden md:flex gap-8 text-gray-600 font-medium">
        <a href="#" class="hover:text-bay-of-many-600 transition-colors">Как это работает</a>
        <a href="#" class="hover:text-bay-of-many-600 transition-colors">Преимущества</a>
        <a href="#" class="hover:text-bay-of-many-600 transition-colors">Контакты</a>
      </div>
    </nav>

    <!-- HERO -->
    <header class="w-full px-12 md:px-32 min-h-[85vh] flex flex-col justify-center pb-16 md:pb-24">
      <div class="w-full max-w-4xl text-left">
        <h1 class="text-3xl md:text-5xl font-bold tracking-tight mb-3 leading-tight min-h-[4rem]">
          Сдай экзамены по математике на максимальный балл без стресса и репетиторов
        </h1>
        <p class="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
          Не умеешь складывать дроби? Мы поможем тебе быстро повторить математику через практику и легкие объяснения.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-start">
          <button class="bg-bay-of-many-600 text-white px-6 py-3 rounded-lg text-base font-medium hover:bg-bay-of-many-700 transition-colors">
            Начать практику
          </button>
        </div>
      </div>
    </header>

    <!-- PROBLEM -->
    <section class="bg-black text-white py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl font-bold mb-12 min-h-[3rem]">
        Частые проблемы школьников:
      </h2>
        <div class="grid md:grid-cols-3 gap-12">
          <div>
            <h3 class="text-xl font-semibold mb-3 flex items-baseline gap-3">
              <span class="text-4xl text-bay-of-many-600 font-bold opacity-80">1.</span>
              Большие пробелы
            </h3>
            <p class="text-gray-400 text-lg leading-relaxed">
              сидишь на уроке и не понимаешь что происходит
            </p>
          </div>
          <div>
            <h3 class="text-xl font-semibold mb-3 flex items-baseline gap-3">
              <span class="text-4xl text-bay-of-many-600 font-bold opacity-80">2.</span>
              нехватка дисциплины
            </h3>
            <p class="text-gray-400 text-lg leading-relaxed">
              осталось мало времени а ты ничего не выучил
            </p>
          </div>
          <div>
            <h3 class="text-xl font-semibold mb-3 flex items-baseline gap-3">
              <span class="text-4xl text-bay-of-many-600 font-bold opacity-80">3.</span>
              Отсутствие практики
            </h3>
            <p class="text-gray-400 text-lg leading-relaxed">
              ты вроде понимаешь тему но не готов к формату и экзаменационным задачам
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SOLUTION -->
    <section class="bg-bay-of-many-600 text-white py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl font-bold mb-6">Чем мы можем тебе помочь</h2>
            <div class="space-y-6 text-lg text-bay-of-many-50">
              <p>
                На сайте планируется размещение не длинных роликов с объяснениями некоторых часто встречающихся школьных тем по математике, алгоритм решения задач и конечно же практические задачи по каждой теме, ознакомление с форматами экзаменов.
              </p>
            </div>
          </div>
          <div class="bg-white/10 p-8 rounded-xl border border-white/20 backdrop-blur-sm">
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <span class="text-white font-bold text-xl">✓</span>
                <span>Короткие видео-объяснения</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-white font-bold text-xl">✓</span>
                <span>Пошаговые алгоритмы решения</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-white font-bold text-xl">✓</span>
                <span>Учись в удобное время</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>


    <!-- FINAL CTA -->
    <section class="py-24">
      <div class="container mx-auto px-6 max-w-3xl text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
          Сдай экзамен на отлично, начав подготовку сегодня
        </h2>
        <button class="bg-bay-of-many-600 text-white px-10 py-5 rounded-lg text-xl font-medium hover:bg-bay-of-many-700 transition-colors inline-block">
          Попробовать бесплатно
        </button>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-gray-100 py-12">
      <div class="container mx-auto px-6 text-center text-gray-500 text-sm">
        <p class="mb-4 text-gray-900 font-semibold text-base">MathAI</p>
        <p>&copy; {{ new Date().getFullYear() }} MathAI. Все права защищены.</p>
      </div>
    </footer>
  </div>
</template>

