<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  IconChevronLeft, 
  IconCircleCheck, 
  IconBrain, 
  IconBook, 
  IconBulb,
  IconTrophy,
  IconRefresh,
  IconClock,
  IconExclamationCircle
} from '@tabler/icons-vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface Problem {
  id: string | number
  question: string
  answer: string
  explanation?: string
}

interface Topic {
  id: string | number
  topic: string
  explanation: string
  problems: Problem[]
  status: string
  score: number
}

const props = defineProps<{
  topic: Topic
}>()

const emit = defineEmits(['back'])

const userAnswers = ref<Record<string | number, string>>({})
const results = ref<Record<string | number, 'correct' | 'wrong' | 'timeout' | null>>({})
const showingHint = ref<Record<string | number, boolean>>({})
const showingSolution = ref<Record<string | number, boolean>>({})
const timers = ref<Record<string | number, number>>({})
const activeTimers = ref<Record<string | number, any>>({})

function startTimer(problemId: string | number) {
  if (activeTimers.value[problemId]) return
  if (results.value[problemId] === 'correct') return
  
  if (timers.value[problemId] === undefined) {
    timers.value[problemId] = 120 // 2 minutes in seconds
  }

  activeTimers.value[problemId] = setInterval(() => {
    if (timers.value[problemId] > 0) {
      timers.value[problemId]--
    } else {
      clearInterval(activeTimers.value[problemId])
      if (results.value[problemId] !== 'correct') {
        results.value[problemId] = 'timeout'
      }
    }
  }, 1000)
}

function stopTimer(problemId: string | number) {
  if (activeTimers.value[problemId]) {
    clearInterval(activeTimers.value[problemId])
    delete activeTimers.value[problemId]
  }
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

onMounted(() => {
  props.topic.problems.forEach(p => startTimer(p.id))
})

onUnmounted(() => {
  Object.values(activeTimers.value).forEach(t => clearInterval(t))
})

function checkAnswer(problemId: string | number) {
  if (results.value[problemId] === 'correct') return
  
  const problem = props.topic.problems.find(p => p.id === problemId)
  if (!problem) return
  
  const rawInput = userAnswers.value[problemId]?.trim().replace(',', '.') || ''
  const isCorrect = rawInput.toLowerCase() === problem.answer.toLowerCase()
  
  if (isCorrect) {
    results.value[problemId] = 'correct'
    stopTimer(problemId)
  } else {
    results.value[problemId] = 'wrong'
  }
}

function revealSolution(problemId: string | number) {
  showingSolution.value[problemId] = true
  stopTimer(problemId)
}

const progress = computed(() => {
  const correct = Object.values(results.value).filter(r => r === 'correct').length
  return Math.round((correct / props.topic.problems.length) * 100)
})

const isCompleted = computed(() => progress.value === 100)

function goBack() {
  emit('back')
}

function toggleHint(problemId: string | number) {
  showingHint.value[problemId] = !showingHint.value[problemId]
}
</script>

<template>
  <div class="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out max-w-6xl mx-auto w-full px-4 lg:px-8">
    <!-- Premium Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
      <div class="flex items-start gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          @click="goBack" 
          class="mt-1 size-10 rounded-xl bg-white/5 hover:bg-brand-purple/20 text-gray-400 hover:text-brand-purple transition-all duration-300 border border-white/5"
        >
          <IconChevronLeft class="size-6" />
        </Button>
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <Badge variant="outline" class="bg-brand-purple/10 text-brand-purple border-brand-purple/20 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest">
              {{ topic.id.toString().startsWith('alg') ? 'Алгебра' : 'Математика' }}
            </Badge>
            <span class="text-xs text-gray-500 font-medium">Модуль {{ topic.id }}</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none drop-shadow-sm">
            {{ topic.topic }}
          </h2>
        </div>
      </div>

      <!-- Compact Progress Tracker -->
      <div class="flex flex-col gap-2 min-w-[200px]">
        <div class="flex justify-between items-end mb-1">
          <span class="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none">Прогресс задания</span>
          <span class="text-sm font-black text-brand-purple leading-none">{{ progress }}%</span>
        </div>
        <div class="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
          <div 
            class="h-full bg-gradient-to-r from-brand-purple-deep to-brand-purple transition-all duration-1000 ease-out relative"
            :style="{ width: `${progress}%` }"
          >
            <div class="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
      <!-- Explanation Column (Sticky-ish) -->
      <div class="lg:col-span-4 space-y-6">
        <div class="group relative">
          <div class="absolute -inset-0.5 bg-gradient-to-r from-brand-purple to-purple-600 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          <div class="relative bg-black/40 border border-white/10 backdrop-blur-xl rounded-2xl p-6 overflow-hidden">
            <div class="flex items-center gap-2 mb-4">
              <div class="p-2 rounded-lg bg-brand-purple/10 text-brand-purple">
                <IconBrain class="size-5" />
              </div>
              <h3 class="text-sm font-black text-white uppercase tracking-wider">Теория дня</h3>
            </div>
            <p class="text-gray-300 leading-relaxed text-sm md:text-base font-medium">
              {{ topic.explanation }}
            </p>
          </div>
        </div>

        <!-- AI Motivation Card -->
        <div class="bg-gradient-to-br from-brand-purple/5 to-transparent border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <IconBulb class="size-16 text-brand-purple" />
          </div>
          <h4 class="text-white font-bold mb-2 flex items-center gap-2">
            <span class="size-1.5 rounded-full bg-brand-purple animate-ping"></span>
            AI Подсказка
          </h4>
          <p class="text-gray-400 text-xs leading-relaxed">
            Решай задачи внимательно. Система анализирует твои ответы в реальном времени, чтобы подбирать лучший уровень сложности.
          </p>
        </div>
      </div>

      <!-- Problems Column -->
      <div class="lg:col-span-8 space-y-4">
        <div v-for="(problem, index) in topic.problems" :key="problem.id" 
             class="group relative bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 transition-all duration-500 hover:border-brand-purple/30 hover:shadow-[0_0_30px_rgba(147,51,234,0.05)]"
             :class="{
               'border-emerald-500/30 bg-emerald-500/5': results[problem.id] === 'correct',
               'border-rose-500/30 bg-rose-500/5': results[problem.id] === 'wrong'
             }">
          
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div class="space-y-1 flex-1">
              <div class="flex items-center gap-3">
                <span class="flex items-center justify-center size-6 rounded-lg bg-white/5 text-[10px] font-black text-gray-500 border border-white/5">
                  {{ index + 1 }}
                </span>
                <p class="text-white text-lg font-bold tracking-tight">{{ problem.question }}</p>
              </div>
              
              <!-- Problem Timer -->
              <div class="flex items-center gap-2 px-9">
                <div class="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest"
                     :class="timers[problem.id] < 30 ? 'text-rose-500 animate-pulse' : 'text-gray-500'">
                  <IconClock class="size-3" />
                  {{ formatTime(timers[problem.id] || 0) }}
                </div>
              </div>
            </div>
            
            <div class="flex items-center gap-3 self-end sm:self-auto">
              <div class="relative">
                <input 
                  v-model="userAnswers[problem.id]"
                  type="text" 
                  placeholder="?"
                  class="w-28 bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-center font-black text-lg text-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all placeholder:text-gray-700"
                  :class="{
                    'border-emerald-500 text-emerald-400': results[problem.id] === 'correct',
                    'border-rose-500 text-rose-400 animate-shake': results[problem.id] === 'wrong' || results[problem.id] === 'timeout'
                  }"
                  :disabled="results[problem.id] === 'correct' || results[problem.id] === 'timeout'"
                  @keyup.enter="checkAnswer(problem.id)"
                />
              </div>
              <Button 
                variant="default"
                size="lg"
                class="bg-brand-purple-deep hover:bg-brand-purple text-white font-black px-6 h-11 rounded-xl transition-all duration-300 active:scale-95 disabled:opacity-50"
                :disabled="results[problem.id] === 'correct'"
                @click="checkAnswer(problem.id)"
              >
                {{ results[problem.id] === 'correct' ? 'Готово' : 'Проверить' }}
              </Button>
            </div>
          </div>
          
          <!-- Feedback Message -->
          <div v-show="results[problem.id]" class="mt-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div v-if="results[problem.id] === 'correct'" class="flex items-center gap-2 text-xs font-black text-emerald-500 uppercase tracking-tighter">
                  <IconCircleCheck class="size-4" /> Отлично! Правильный ответ
                </div>
                <div v-else-if="results[problem.id] === 'timeout'" class="flex items-center gap-2 text-xs font-black text-rose-500 uppercase tracking-tighter">
                  <IconExclamationCircle class="size-4" /> Время вышло!
                </div>
                <div v-else class="flex items-center gap-2 text-xs font-black text-rose-500 uppercase tracking-tighter">
                  <IconRefresh class="size-4 animate-spin-slow" /> Почти! Попробуй еще раз
                </div>
              </div>
              
              <button 
                v-if="results[problem.id] === 'wrong' || results[problem.id] === 'timeout'"
                @click="revealSolution(problem.id)"
                class="text-[10px] font-black text-brand-purple uppercase hover:underline flex items-center gap-1.5"
              >
                <IconBulb class="size-3" />
                {{ showingSolution[problem.id] ? 'Решение показано' : 'Посмотреть решение' }}
              </button>
            </div>

            <!-- Detailed Solution Area -->
            <div v-if="showingSolution[problem.id]" 
                 class="p-4 rounded-xl bg-brand-purple/5 border border-brand-purple/20 space-y-3 animate-in zoom-in-95 duration-200">
              <div class="flex items-center justify-between border-b border-brand-purple/10 pb-2">
                <span class="text-[10px] font-black text-brand-purple uppercase tracking-widest">Правильный ответ: {{ problem.answer }}</span>
              </div>
              <div class="text-xs md:text-sm text-gray-300 leading-relaxed font-medium">
                <p class="font-bold text-white mb-1">Пошаговое объяснение:</p>
                <div class="prose prose-invert prose-sm max-w-none whitespace-pre-wrap">
                  {{ problem.explanation || 'К сожалению, подробное объяснение для этой задачи пока недоступно.' }}
                </div>
              </div>
            </div>
          </div>

          <!-- Hint Area -->
          <div v-if="showingHint[problem.id] && results[problem.id] === 'wrong'" 
               class="mt-3 p-3 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-[11px] text-brand-purple leading-snug animate-in zoom-in-95 duration-200">
            <strong>Подсказка:</strong> Перепроверь расчеты и не забудь про знаки плюс и минус. Если ответ содержит десятичную дробь, используй точку или запятую.
          </div>
        </div>

        <!-- Completion Celebration -->
        <div v-if="isCompleted" 
             class="p-8 rounded-3xl bg-gradient-to-br from-brand-purple/20 to-brand-purple/5 border border-brand-purple/30 flex flex-col items-center text-center gap-4 animate-in zoom-in-95 duration-500 delay-300">
          <div class="size-16 rounded-full bg-brand-purple flex items-center justify-center shadow-[0_0_30px_rgba(147,51,234,0.3)]">
            <IconTrophy class="size-8 text-white" />
          </div>
          <div class="space-y-1">
            <h3 class="text-2xl font-black text-white">Тема освоена!</h3>
            <p class="text-gray-400 text-sm">Ты успешно решил все задачи в этом модуле. Продолжай в том же духе!</p>
          </div>
          <Button @click="goBack" class="mt-2 bg-white text-black hover:bg-white/90 font-black rounded-xl px-8">
            К списку тем
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-shake {
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

.animate-spin-slow {
  animation: spin 3s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
