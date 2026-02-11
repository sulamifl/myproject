<script setup lang="ts">



useHead({
  title: 'Commonly — Подготовка к экзаменам по математике',
  meta: [
    { name: 'description', content: 'Умная AI-платформа для школьников. Повторяй математику, решай задачи и готовься к экзаменам быстро.' }
  ]
})
</script>

<template>
  <div class="min-h-screen bg-black font-sans text-gray-900 selection:bg-dark-blue-500 pb-20 relative overflow-x-hidden">
    <!-- HEADER -->
    <!-- HEADER -->
    <nav class="w-full py-8 flex items-center justify-center relative z-50 bg-black animate-fade-up">
      <!-- Left: Logo -->
      <div class="absolute left-12 md:left-32 text-2xl font-black font-syne tracking-tight text-dark-blue-400 hover:text-dark-blue-300 transition-colors cursor-default">commonly</div>
      
      <!-- Center: Navigation Links -->
      <div class="hidden md:flex gap-8 text-white font-medium">
        <a href="#" class="hover:text-dark-blue-400 transition-colors">Как это работает</a>
        <a href="#" class="hover:text-dark-blue-400 transition-colors">Преимущества</a>
        <a href="#" class="hover:text-dark-blue-400 transition-colors">Контакты</a>
      </div>

      <!-- Right: Auth Buttons -->
      <div class="absolute right-8 md:right-24 flex items-center gap-4">
        <button class="text-white hover:text-dark-blue-400 font-medium transition-colors">
          Log in
        </button>
        <button class="bg-dark-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-dark-blue-500 transition-colors">
          Sign up
        </button>
      </div>
      

    </nav>

    <!-- HERO -->
    <header class="w-full bg-black px-12 md:px-32 min-h-[85vh] flex flex-col justify-center items-center pb-16 md:pb-24 relative overflow-hidden">
      <!-- Background Glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-dark-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div class="w-full max-w-4xl text-center mx-auto">
        <h1 class="text-3xl md:text-5xl text-dark-blue-400 font-black font-nunito tracking-tight mb-8 leading-tight min-h-[4rem] animate-fade-up delay-100">
          Сдай экзамены по математике на максимальный балл без стресса и репетиторов
        </h1>
        <div class="flex justify-center animate-fade-up delay-200">
          <button class="bg-dark-blue-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-dark-blue-500 transition-colors shadow-lg shadow-dark-blue-900/20">
            Начать практику
          </button>
        </div>
      </div>
    </header>

    <!-- PROBLEM -->
    <section class="bg-black text-white py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl font-black font-syne mb-12 min-h-[3rem] text-center text-dark-blue-400 animate-fade-up delay-300">
        Частые проблемы школьников:
      </h2>
        <div class="grid md:grid-cols-3 gap-12">
          <div class="animate-fade-up delay-400">
            <h3 class="text-xl font-semibold mb-3 flex items-baseline gap-3">
              <span class="text-4xl text-dark-blue-500 font-bold opacity-80">1.</span>
              Большие пробелы
            </h3>
            <p class="text-dark-blue-200 text-lg leading-relaxed">
              сидишь на уроке и не понимаешь что происходит
            </p>
          </div>
          <div class="animate-fade-up delay-500">
            <h3 class="text-xl font-semibold mb-3 flex items-baseline gap-3">
              <span class="text-4xl text-dark-blue-500 font-bold opacity-80">2.</span>
              нехватка дисциплины
            </h3>
            <p class="text-dark-blue-200 text-lg leading-relaxed">
              осталось мало времени а ты ничего не выучил
            </p>
          </div>
          <div class="animate-fade-up delay-600">
            <h3 class="text-xl font-semibold mb-3 flex items-baseline gap-3">
              <span class="text-4xl text-dark-blue-500 font-bold opacity-80">3.</span>
              Отсутствие практики
            </h3>
            <p class="text-dark-blue-200 text-lg leading-relaxed">
              ты вроде понимаешь тему но не готов к формату и экзаменационным задачам
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SOLUTION -->
    <section class="bg-black text-white py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl font-black font-syne mb-6 text-dark-blue-400">Чем мы можем тебе помочь</h2>
            <div class="space-y-6 text-lg text-gray-300">
              <p>
                На сайте планируется размещение не длинных роликов с объяснениями некоторых часто встречающихся школьных тем по математике, алгоритм решения задач и конечно же практические задачи по каждой теме, ознакомление с форматами экзаменов.
              </p>
            </div>
          </div>
          <div class="bg-white/10 p-8 rounded-xl border border-white/20 backdrop-blur-sm">
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <span class="text-dark-blue-200 font-bold text-xl">✓</span>
                <span>Короткие видео-объяснения</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-dark-blue-200 font-bold text-xl">✓</span>
                <span>Пошаговые алгоритмы решения</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-dark-blue-200 font-bold text-xl">✓</span>
                <span>Учись в удобное время</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>



    <!-- PRICING -->
    <section class="bg-black text-white py-24">
      <div class="container mx-auto px-6 max-w-6xl">
        <h2 class="text-3xl font-black font-syne mb-16 text-center text-dark-blue-400">
          Выбери свой план
        </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Card 1 -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300">
            <h3 class="text-xl font-bold mb-2 text-white">Старт</h3>
            <p class="text-gray-400 text-sm mb-6">Для начала подготовки</p>
            <div class="text-4xl font-black font-syne text-dark-blue-400 mb-6">0 ₽</div>
            <ul class="space-y-3 mb-8 text-gray-300">
              <li class="flex items-center gap-2"><span class="text-dark-blue-400">✓</span> Базовые темы</li>
              <li class="flex items-center gap-2"><span class="text-dark-blue-400">✓</span> Простые тесты</li>
            </ul>
            <button class="w-full py-3 rounded-lg border border-dark-blue-400 text-dark-blue-400 font-medium hover:bg-dark-blue-400 hover:text-white transition-colors">
              Выбрать
            </button>
          </div>

          <!-- Card 2 -->
          <div class="bg-dark-blue-900/20 border border-dark-blue-500/30 rounded-2xl p-8 relative transform scale-105 shadow-2xl shadow-dark-blue-900/20">
            <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-dark-blue-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Популярный
            </div>
            <h3 class="text-xl font-bold mb-2 text-white">Продвинутый</h3>
            <p class="text-gray-400 text-sm mb-6">Для уверенной сдачи</p>
            <div class="text-5xl font-black font-syne text-dark-blue-400 mb-6">0 ₽</div>
            <ul class="space-y-3 mb-8 text-gray-300">
              <li class="flex items-center gap-2"><span class="text-dark-blue-400">✓</span> Все темы</li>
              <li class="flex items-center gap-2"><span class="text-dark-blue-400">✓</span> Видеоразборы</li>
              <li class="flex items-center gap-2"><span class="text-dark-blue-400">✓</span> Статистика</li>
            </ul>
            <button class="w-full py-3 rounded-lg bg-dark-blue-600 text-white font-medium hover:bg-dark-blue-500 transition-colors shadow-lg shadow-dark-blue-600/25">
              Начать бесплатно
            </button>
          </div>

          <!-- Card 3 -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300">
            <h3 class="text-xl font-bold mb-2 text-white">Экзамен</h3>
            <p class="text-gray-400 text-sm mb-6">Полное погружение</p>
            <div class="text-4xl font-black font-syne text-dark-blue-400 mb-6">0 ₽</div>
            <ul class="space-y-3 mb-8 text-gray-300">
              <li class="flex items-center gap-2"><span class="text-dark-blue-400">✓</span> Сложные задачи</li>
              <li class="flex items-center gap-2"><span class="text-dark-blue-400">✓</span> Пробные варианты</li>
            </ul>
            <button class="w-full py-3 rounded-lg border border-dark-blue-400 text-dark-blue-400 font-medium hover:bg-dark-blue-400 hover:text-white transition-colors">
              Выбрать
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA -->
    <section class="py-24 bg-black">
      <div class="container mx-auto px-6 max-w-3xl text-center">
        <h2 class="text-3xl md:text-4xl font-black font-syne mb-8 text-dark-blue-400">
          Сдай экзамен на отлично, начав подготовку сегодня
        </h2>
        <button class="bg-dark-blue-600 text-white px-10 py-5 rounded-lg text-xl font-medium hover:bg-dark-blue-700 transition-colors inline-block shadow-lg shadow-dark-blue-900/40">
          Попробовать бесплатно
        </button>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-white/10 py-12 bg-black">
      <div class="container mx-auto px-6 text-center text-gray-400 text-sm">
        <p class="mb-4 text-white font-black font-syne text-lg">Commonly</p>
        <p>&copy; {{ new Date().getFullYear() }} Commonly. Все права защищены.</p>
      </div>
    </footer>
  </div>
</template>

