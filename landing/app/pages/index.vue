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
        <button class="text-white hover:text-dark-blue-300 font-medium transition-colors hover:scale-105 active:scale-95 duration-200">
          Log in
        </button>
        <button class="bg-dark-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-dark-blue-900/40">
          Sign up
        </button>
      </div>
      

    </nav>

    <!-- HERO -->
    <header class="w-full bg-black px-12 md:px-32 min-h-[85vh] flex flex-col justify-center items-center pb-16 md:pb-24 relative overflow-hidden">
      <!-- Background Glows -->
      <div class="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-screen"></div>
      
      <div class="w-full max-w-4xl text-center mx-auto">
        <h1 class="text-3xl md:text-5xl text-dark-blue-400 font-black font-nunito tracking-tight mb-8 leading-tight min-h-[4rem] animate-fade-up delay-100">
          Сдай экзамены по математике на максимальный балл без стресса и репетиторов
        </h1>
        <div class="flex justify-center animate-fade-up delay-200">
          <button class="bg-dark-blue-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-dark-blue-900/40">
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
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Problem 1 -->
          <div class="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-dark-blue-500/30 transition-all duration-300 hover:-translate-y-1 animate-fade-up delay-400">
            <div class="w-12 h-12 rounded-full bg-dark-blue-900/30 flex items-center justify-center text-dark-blue-400 font-black text-xl mb-6 group-hover:bg-dark-blue-600 group-hover:text-white transition-colors border border-dark-blue-500/20">
              1
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-dark-blue-300 transition-colors">
              Большие пробелы
            </h3>
            <p class="text-gray-400 leading-relaxed text-base group-hover:text-gray-300 transition-colors">
              Сидишь на уроке и не понимаешь что происходит, потому что упустил материал прошлых лет.
            </p>
          </div>

          <!-- Problem 2 -->
          <div class="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-dark-blue-500/30 transition-all duration-300 hover:-translate-y-1 animate-fade-up delay-500">
            <div class="w-12 h-12 rounded-full bg-dark-blue-900/30 flex items-center justify-center text-dark-blue-400 font-black text-xl mb-6 group-hover:bg-dark-blue-600 group-hover:text-white transition-colors border border-dark-blue-500/20">
              2
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-dark-blue-300 transition-colors">
              Нехватка дисциплины
            </h3>
            <p class="text-gray-400 leading-relaxed text-base group-hover:text-gray-300 transition-colors">
              Осталось мало времени до экзамена, а ты ничего не выучил и постоянно откладываешь.
            </p>
          </div>

          <!-- Problem 3 -->
          <div class="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-dark-blue-500/30 transition-all duration-300 hover:-translate-y-1 animate-fade-up delay-600">
            <div class="w-12 h-12 rounded-full bg-dark-blue-900/30 flex items-center justify-center text-dark-blue-400 font-black text-xl mb-6 group-hover:bg-dark-blue-600 group-hover:text-white transition-colors border border-dark-blue-500/20">
              3
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-dark-blue-300 transition-colors">
              Отсутствие практики
            </h3>
            <p class="text-gray-400 leading-relaxed text-base group-hover:text-gray-300 transition-colors">
              Вроде понимаешь тему, но теряешься перед форматом экзаменационных задач.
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
          <div class="relative group">
            <div class="absolute -inset-[1px] bg-gradient-to-r from-dark-blue-500 to-purple-500 rounded-2xl opacity-20 blur-sm pointer-events-none"></div>
            <div class="relative bg-black p-8 rounded-2xl border border-white/5 shadow-2xl overflow-hidden">
             <!-- Corner Gradients -->
              <div class="absolute top-0 right-0 w-32 h-32 bg-dark-blue-600/10 blur-[50px] rounded-full pointer-events-none"></div>
              <div class="absolute bottom-0 left-0 w-32 h-32 bg-purple-600/10 blur-[50px] rounded-full pointer-events-none"></div>
              
              <ul class="space-y-8 relative z-10">
                <li class="flex items-start gap-5">
                   <div class="mt-1 min-w-[24px] text-dark-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-7">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
                    </svg>
                  </div>
                  <div>
                    <span class="block text-white font-bold text-lg mb-1">Короткие видео-объяснения</span>
                    <span class="text-gray-400 leading-relaxed">Только суть, без воды и лишней теории</span>
                  </div>
                </li>
                <li class="flex items-start gap-5">
                   <div class="mt-1 min-w-[24px] text-dark-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-7">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 17.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                  </div>
                  <div>
                    <span class="block text-white font-bold text-lg mb-1">Пошаговые алгоритмы</span>
                    <span class="text-gray-400 leading-relaxed">Понятные схемы решения для каждого типа задач</span>
                  </div>
                </li>
                <li class="flex items-start gap-5">
                   <div class="mt-1 min-w-[24px] text-dark-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-7">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                  <div>
                    <span class="block text-white font-bold text-lg mb-1">Учись в удобное время</span>
                    <span class="text-gray-400 leading-relaxed">Доступ к платформе 24/7 с любого устройства</span>
                  </div>
                </li>
              </ul>
            </div>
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
            <button class="w-full py-3 rounded-lg bg-dark-blue-600 text-white font-medium hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-dark-blue-600/25">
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

