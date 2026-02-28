<script setup lang="ts">
import { onMounted } from 'vue'

useHead({
  title: 'Commonly — Подготовка к экзаменам по математике',
  link: [
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Inter:wght@400..700&display=swap' }
  ],
  meta: [
    { name: 'description', content: 'Умная AI-платформа для школьников. Повторяй математику, решай задачи и готовься к экзаменам быстро.' }
  ]
})

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })

  document.querySelectorAll('.scroll-fade, .scroll-up').forEach((el) => {
    observer.observe(el)
  })
})
</script>

<template>
  <div class="min-h-screen bg-black font-['Inter'] text-gray-900 selection:bg-brand-purple/30 pb-20 relative overflow-x-hidden scroll-smooth">
    <!-- HEADER -->
    <!-- HEADER -->
    <nav class="w-full py-6 flex items-center justify-center sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5 animate-fade-up">
      <!-- Left: Logo -->
      <div class="absolute left-12 md:left-32 text-xl font-extrabold font-['Manrope'] tracking-tight text-brand-purple hover:text-brand-purple-deep transition-all duration-500 cursor-default">commonly</div>
      
      <!-- Center: Navigation Links -->
      <div class="hidden md:flex gap-8 text-white font-medium text-sm">
        <a href="#how-it-works" class="hover:text-brand-purple transition-all duration-500">Как это работает</a>
        <a href="#pricing" class="hover:text-brand-purple transition-all duration-500">Тарифы</a>
        <a href="#" class="hover:text-brand-purple transition-all duration-500">Контакты</a>
      </div>

      <!-- Right: Auth Buttons -->
      <div class="absolute right-8 md:right-24 flex items-center gap-4">
        <a href="/dashboard/register" class="bg-brand-purple text-white px-3.5 py-1.5 rounded-lg text-xs font-bold hover:scale-105 active:scale-95 transition-all duration-500 shadow-lg shadow-brand-purple/40 flex items-center gap-2">
          Get started
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>
      

    </nav>

    <!-- HERO -->
    <header class="w-full bg-black px-12 md:px-32 min-h-[85vh] flex flex-col justify-start items-center pt-32 pb-16 md:pb-24 relative overflow-hidden">
      <!-- Background Glows -->
      <div class="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-screen"></div>
      
      <div class="w-full max-w-4xl text-center mx-auto">
        <h1 class="text-3xl md:text-5xl text-brand-purple font-extrabold font-['Manrope'] tracking-tight mb-6 leading-tight min-h-[4rem] animate-fade-up delay-100">
          Сдай экзамены по математике на максимальный балл без стресса и репетиторов
        </h1>
        <p class="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto animate-fade-up delay-200">
          Умная платформа с простыми объяснениями, пошаговыми алгоритмами и мгновенной проверкой
        </p>
        <div class="flex justify-center animate-fade-up delay-300">
          <a href="/dashboard/register" class="bg-brand-purple text-white px-6 py-3 rounded-lg text-base font-bold hover:scale-105 active:scale-95 transition-all duration-500 shadow-lg shadow-brand-purple/40 text-center flex items-center gap-3">
            Get started
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-4.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </header>

    <!-- PROBLEM -->
    <section class="bg-black text-white py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl font-extrabold font-['Manrope'] mb-12 min-h-[3rem] text-center text-brand-purple scroll-up">
        Частые проблемы школьников:
      </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Problem 1 -->
          <div class="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-purple/30 transition-all duration-300 scroll-up delay-100">
            <div class="w-12 h-12 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple font-black text-xl mb-6 transition-colors border border-brand-purple/20">
              1
            </div>
            <h3 class="text-xl font-bold text-white mb-3 transition-colors">
              Большие пробелы
            </h3>
            <p class="text-gray-400 leading-relaxed text-base transition-colors">
              Сидишь на уроке и не понимаешь что происходит, потому что упустил материал прошлых лет.
            </p>
          </div>

          <!-- Problem 2 -->
          <div class="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-purple/30 transition-all duration-300 scroll-up delay-200">
            <div class="w-12 h-12 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple font-black text-xl mb-6 transition-colors border border-brand-purple/20">
              2
            </div>
            <h3 class="text-xl font-bold text-white mb-3 transition-colors">
              Нехватка дисциплины
            </h3>
            <p class="text-gray-400 leading-relaxed text-base transition-colors">
              Осталось мало времени до экзамена, а ты ничего не выучил и постоянно откладываешь.
            </p>
          </div>

          <!-- Problem 3 -->
          <div class="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-purple/30 transition-all duration-300 scroll-up delay-300">
            <div class="w-12 h-12 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple font-black text-xl mb-6 transition-colors border border-brand-purple/20">
              3
            </div>
            <h3 class="text-xl font-bold text-white mb-3 transition-colors">
              Отсутствие практики
            </h3>
            <p class="text-gray-400 leading-relaxed text-base transition-colors">
              Вроде понимаешь тему, но теряешься перед форматом экзаменационных задач.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SOLUTION -->
    <section id="how-it-works" class="bg-black text-white py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div class="scroll-up delay-100">
            <h2 class="text-3xl font-extrabold font-['Manrope'] mb-6 text-brand-purple">Чем мы можем тебе помочь</h2>
            <div class="space-y-6 text-lg text-gray-300">
              <p>
                На сайте планируется размещение не длинных роликов с объяснениями некоторых часто встречающихся школьных тем по математике, алгоритм решения задач и конечно же практические задачи по каждой теме, ознакомление с форматами экзаменов.
              </p>
            </div>
          </div>
          <div class="relative group scroll-up delay-200">
            <div class="absolute -inset-[1px] bg-gradient-to-r from-brand-purple to-purple-500 rounded-2xl opacity-20 blur-sm pointer-events-none"></div>
            <div class="relative bg-black p-6 md:p-7 rounded-2xl border border-white/5 shadow-2xl overflow-hidden">
             <!-- Corner Gradients -->
              <div class="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 blur-[50px] rounded-full pointer-events-none"></div>
              <div class="absolute bottom-0 left-0 w-32 h-32 bg-purple-600/10 blur-[50px] rounded-full pointer-events-none"></div>
              
              <ul class="space-y-6 relative z-10">
                <li class="flex items-start gap-4">
                   <div class="mt-1 min-w-[20px] text-brand-purple">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
                    </svg>
                  </div>
                  <div>
                    <span class="block text-white font-bold text-base mb-0.5">Короткие видео-объяснения</span>
                    <span class="text-gray-400 text-sm leading-relaxed">Только суть, без воды и лишней теории</span>
                  </div>
                </li>
                <li class="flex items-start gap-4">
                   <div class="mt-1 min-w-[20px] text-brand-purple">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-6">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 17.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                  </div>
                  <div>
                    <span class="block text-white font-bold text-base mb-0.5">Пошаговые алгоритмы</span>
                    <span class="text-gray-400 text-sm leading-relaxed">Понятные схемы решения для каждого типа задач</span>
                  </div>
                </li>
                <li class="flex items-start gap-4">
                   <div class="mt-1 min-w-[20px] text-brand-purple">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                  <div>
                    <span class="block text-white font-bold text-base mb-0.5">Учись в удобное время</span>
                    <span class="text-gray-400 text-sm leading-relaxed">Доступ к платформе 24/7 с любого устройства</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>



    <!-- PRICING -->
    <section id="pricing" class="bg-black text-white py-24">
      <div class="container mx-auto px-6 max-w-6xl">
        <h2 class="text-3xl font-extrabold font-['Manrope'] mb-16 text-center text-brand-purple scroll-up">
          Выбери свой план
        </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Card 1 -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300 scroll-up delay-100">
            <h3 class="text-xl font-bold mb-2 text-white">Старт</h3>
            <p class="text-gray-400 text-sm mb-6 font-medium">Для начала подготовки</p>
            <div class="text-4xl font-extrabold font-['Manrope'] text-brand-purple mb-6">0 ₽</div>
            <ul class="space-y-3 mb-8 text-gray-300">
              <li class="flex items-center gap-2"><span class="text-brand-purple">✓</span> Базовые темы</li>
              <li class="flex items-center gap-2"><span class="text-brand-purple">✓</span> Простые тесты</li>
            </ul>
            <button class="w-full py-2.5 rounded-lg border border-brand-purple text-brand-purple text-sm font-medium hover:bg-brand-purple hover:text-white transition-all duration-500">
              Выбрать
            </button>
          </div>

          <!-- Card 2 -->
          <div class="bg-brand-purple/10 border border-brand-purple/30 rounded-2xl p-6 relative transform md:scale-105 shadow-2xl shadow-brand-purple/20 scroll-up delay-200">
            <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-purple-deep text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Популярный
            </div>
            <h3 class="text-xl font-bold mb-2 text-white">Продвинутый</h3>
            <p class="text-gray-400 text-sm mb-6 font-medium">Для уверенной сдачи</p>
            <div class="text-5xl font-extrabold font-['Manrope'] text-brand-purple mb-6">0 ₽</div>
            <ul class="space-y-3 mb-8 text-gray-300">
              <li class="flex items-center gap-2"><span class="text-brand-purple">✓</span> Все темы</li>
              <li class="flex items-center gap-2"><span class="text-brand-purple">✓</span> Видеоразборы</li>
              <li class="flex items-center gap-2"><span class="text-brand-purple">✓</span> Статистика</li>
            </ul>
            <a href="/dashboard/register" class="w-full block py-2.5 rounded-lg bg-brand-purple text-white text-sm font-bold hover:scale-105 active:scale-95 transition-all duration-500 shadow-lg shadow-brand-purple/40 text-center">
              Начать бесплатно
            </a>
          </div>

          <!-- Card 3 -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300 scroll-up delay-300">
            <h3 class="text-xl font-bold mb-2 text-white">Экзамен</h3>
            <p class="text-gray-400 text-sm mb-6 font-medium">Полное погружение</p>
            <div class="text-4xl font-extrabold font-['Manrope'] text-brand-purple mb-6">0 ₽</div>
            <ul class="space-y-3 mb-8 text-gray-300">
              <li class="flex items-center gap-2"><span class="text-brand-purple">✓</span> Сложные задачи</li>
              <li class="flex items-center gap-2"><span class="text-brand-purple">✓</span> Пробные варианты</li>
            </ul>
            <button class="w-full py-2.5 rounded-lg border border-brand-purple text-brand-purple text-sm font-medium hover:bg-brand-purple hover:text-white transition-all duration-500">
              Выбрать
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA -->
    <section class="py-24 bg-black">
      <div class="container mx-auto px-6 max-w-3xl text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold font-['Manrope'] mb-8 text-brand-purple scroll-up">
          Сдай экзамен на отлично, начав подготовку сегодня
        </h2>
        <div class="scroll-up delay-200">
          <a href="/dashboard/register" class="bg-brand-purple text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-brand-purple-deep transition-all duration-500 inline-block shadow-lg shadow-brand-purple/40 text-center">
            Попробовать бесплатно
          </a>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="border-t border-white/10 py-12 bg-black">
      <div class="container mx-auto px-6 text-center text-gray-400 text-sm">
        <p class="mb-4 text-white font-extrabold font-['Manrope'] text-lg">Commonly</p>
        <p>&copy; {{ new Date().getFullYear() }} Commonly. Все права защищены.</p>
      </div>
    </footer>
  </div>
</template>

