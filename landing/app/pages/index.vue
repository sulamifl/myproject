<script setup lang="ts">
import DecryptedText from '@/components/landing/DecryptedText.vue'
import gsap from 'gsap'
import { onMounted } from 'vue'

onMounted(() => {
  gsap.set('.fade-in-element', { autoAlpha: 0 })
  
  gsap.to('.fade-in-element', {
    autoAlpha: 1,
    duration: 0.6,
    stagger: 0.1,
    delay: 0.1,
    ease: 'power2.out'
  })
})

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
    <nav class="container mx-auto px-6 py-8 flex items-center justify-center relative z-50">
      <div class="absolute left-6 md:left-10 text-2xl font-bold tracking-tight text-gray-900 fade-in-element opacity-0">commonly</div>
      
      <!-- Menu -->
      <div class="hidden md:flex gap-8 text-gray-600 font-medium fade-in-element opacity-0">
        <a href="#" class="hover:text-bay-of-many-600 transition-colors">Как это работает</a>
        <a href="#" class="hover:text-bay-of-many-600 transition-colors">Преимущества</a>
        <a href="#" class="hover:text-bay-of-many-600 transition-colors">Контакты</a>
      </div>
    </nav>

    <!-- HERO -->
    <header class="container mx-auto px-6 py-24 md:py-32 text-center max-w-4xl">
      <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight min-h-[4rem] fade-in-element opacity-0">
        <DecryptedText
          text="Подготовься к экзамену по математике без стресса"
          :speed="50"
          :max-iterations="10"
          :sequential="true"
          reveal-direction="start"
          animate-on="view"
          class-name="text-gray-900"
          encrypted-class-name="text-bay-of-many-400"
        />
      </h1>
      <p class="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed fade-in-element opacity-0">
        Умная платформа, которая объясняет сложные темы простым языком и тренирует на реальных заданиях.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center fade-in-element opacity-0">
        <button class="bg-bay-of-many-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-bay-of-many-700 transition-colors">
          Начать практику
        </button>
      </div>
    </header>

    <!-- PROBLEM -->
    <section class="bg-gray-50 py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-3xl font-bold mb-12 min-h-[3rem]">
        <DecryptedText
          text="Почему готовиться так сложно?"
          :speed="50"
          :max-iterations="10"
          reveal-direction="center"
          animate-on="view"
          class-name="text-gray-900"
          encrypted-class-name="text-bay-of-many-400"
        />
      </h2>
        <div class="grid md:grid-cols-3 gap-12">
          <div>
            <h3 class="text-xl font-semibold mb-3">Всё забывается</h3>
            <p class="text-gray-600 text-lg leading-relaxed">
              Формулы и темы вылетают из головы через неделю после урока.
            </p>
          </div>
          <div>
            <h3 class="text-xl font-semibold mb-3">Экзамены пугают</h3>
            <p class="text-gray-600 text-lg leading-relaxed">
              Непонятно, чего ждать, и страшно сделать ошибку в важном задании.
            </p>
          </div>
          <div>
            <h3 class="text-xl font-semibold mb-3">Слишком долго</h3>
            <p class="text-gray-600 text-lg leading-relaxed">
              Приходится тратить часы на поиск нужной теории и подходящих задач.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SOLUTION -->
    <section class="py-24">
      <div class="container mx-auto px-6 max-w-5xl">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl font-bold mb-6">Ваш личный репетитор, который всегда рядом</h2>
            <div class="space-y-6 text-lg text-gray-600">
              <p>
                Наша AI-система анализирует, где именно ты ошибаешься, и объясняет эту тему до тех пор, пока ты не поймешь.
              </p>
              <p>
                Больше не нужно гуглить решения. Платформа сама покажет, как решать задачи, шаг за шагом.
              </p>
            </div>
          </div>
          <div class="bg-bay-of-many-50 p-8 rounded-xl border border-bay-of-many-100">
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <span class="text-bay-of-many-600 font-bold text-xl">✓</span>
                <span>Мгновенная проверка ответов</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-bay-of-many-600 font-bold text-xl">✓</span>
                <span>Теория ровно по школьной программе</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-bay-of-many-600 font-bold text-xl">✓</span>
                <span>Генерация похожих задач для тренировки</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="bg-gray-50 py-24">
      <div class="container mx-auto px-6 max-w-5xl text-center">
        <h2 class="text-3xl font-bold mb-12 min-h-[3rem]">
        <DecryptedText
          text="Как это работает"
          :speed="50"
          :max-iterations="10"
          reveal-direction="center"
          animate-on="view"
          class-name="text-gray-900"
          encrypted-class-name="text-bay-of-many-400"
        />
      </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-left">
            <span class="block text-6xl font-bold text-gray-200 mb-4">600+</span> <!-- Placeholder-ish stylized number -->
            <div class="text-4xl font-bold text-bay-of-many-600 mb-4">1</div>
            <h3 class="text-xl font-bold mb-2">Выбери тему</h3>
            <p class="text-gray-600">Открой раздел, который нужно подтянуть, или выбери вариант экзамена.</p>
          </div>
          <div class="text-left">
             <div class="text-4xl font-bold text-bay-of-many-600 mb-4">2</div>
            <h3 class="text-xl font-bold mb-2">Решай с подсказками</h3>
            <p class="text-gray-600">Если застрял — AI подскажет ход решения, не давая готовый ответ сразу.</p>
          </div>
          <div class="text-left">
             <div class="text-4xl font-bold text-bay-of-many-600 mb-4">3</div>
            <h3 class="text-xl font-bold mb-2">Закрепляй результат</h3>
            <p class="text-gray-600">Система подберет похожие задачи, чтобы ты точно запомнил метод.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ADVANTAGES -->
    <section class="py-24">
      <div class="container mx-auto px-6 max-w-6xl">
        <h2 class="text-3xl font-bold mb-12 min-h-[3rem]">
        <DecryptedText
          text="Что ты получаешь"
          :speed="50"
          :max-iterations="10"
          reveal-direction="center"
          animate-on="view"
          class-name="text-gray-900"
          encrypted-class-name="text-bay-of-many-400"
        />
      </h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="p-6 border border-gray-100 rounded-lg">
            <h3 class="font-bold text-lg mb-2">Быстрее учишься</h3>
            <p class="text-gray-600 text-sm">Не трать время на то, что и так знаешь. Фокус на слабом.</p>
          </div>
          <div class="p-6 border border-gray-100 rounded-lg">
            <h3 class="font-bold text-lg mb-2">Меньше стресса</h3>
            <p class="text-gray-600 text-sm">Ты будешь уверен в своих силах перед контрольной.</p>
          </div>
          <div class="p-6 border border-gray-100 rounded-lg">
            <h3 class="font-bold text-lg mb-2">Выше баллы</h3>
            <p class="text-gray-600 text-sm">Статистика показывает рост успеваемости за 2 недели.</p>
          </div>
          <div class="p-6 border border-gray-100 rounded-lg">
            <h3 class="font-bold text-lg mb-2">Своя программа</h3>
            <p class="text-gray-600 text-sm">Никаких скучных лекций, только практика.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FOR WHOM -->
    <section class="bg-gray-50 py-24">
       <div class="container mx-auto px-6 max-w-4xl text-center">
         <h2 class="text-3xl font-bold mb-12 min-h-[3rem]">
        <DecryptedText
          text="Для кого это?"
          :speed="50"
          :max-iterations="10"
          reveal-direction="center"
          animate-on="view"
          class-name="text-gray-900"
          encrypted-class-name="text-bay-of-many-400"
        />
      </h2>
         <div class="flex flex-col sm:flex-row gap-8 justify-center">
            <div class="bg-white p-8 rounded-xl border border-gray-100 flex-1">
              <h3 class="text-xl font-bold mb-2">Школьники 11–17 лет</h3>
              <p class="text-gray-600">Которые хотят тратить меньше времени на домашку и подготовку.</p>
            </div>
            <div class="bg-white p-8 rounded-xl border border-gray-100 flex-1">
              <h3 class="text-xl font-bold mb-2">Родители</h3>
              <p class="text-gray-600">Которые хотят быть спокойны за оценки и будущее своих детей.</p>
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

