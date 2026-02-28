<script setup lang="ts">
import { IconTrendingDown, IconTrendingUp, IconBook, IconBrain, IconCircleCheck, IconChartBar } from "@tabler/icons-vue"

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
const props = withDefaults(defineProps<{
  totalTopics?: number
  completedTopics?: number
  averageScore?: number
  totalSolved?: number
  examsDone?: number
  examsTotal?: number
}>(), {
  totalTopics: 0,
  completedTopics: 0,
  averageScore: 0,
  totalSolved: 0,
  examsDone: 0,
  examsTotal: 0
})

const progressPercent = computed(() =>
  props.totalTopics > 0 ? Math.round((props.completedTopics / props.totalTopics) * 100) : 0
)
</script>

<template>
  <div class="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
    <Card class="@container/card bg-black border-white/10 text-white hover:border-brand-purple/20 transition-colors">
      <CardHeader>
        <CardDescription class="text-gray-400">Пройдено тем</CardDescription>
        <CardTitle class="text-2xl font-extrabold font-sans tabular-nums @[250px]/card:text-3xl text-brand-purple">
          {{ props.completedTopics }} / {{ props.totalTopics }}
        </CardTitle>
        <CardAction>
          <Badge class="bg-brand-purple/20 text-brand-purple border-brand-purple/30">
            <IconBook class="size-3 mr-1" />
            {{ progressPercent }}%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div v-if="props.completedTopics > 0" class="line-clamp-1 flex gap-2 font-medium text-brand-purple">
          +2 за неделю <IconTrendingUp class="size-4" />
        </div>
        <div v-else class="line-clamp-1 flex gap-2 font-medium text-gray-400 italic">
          Прогресс пока отсутствует
        </div>
      </CardFooter>
    </Card>

    <Card class="@container/card bg-black border-white/10 text-white hover:border-emerald-500/20 transition-colors">
      <CardHeader>
        <CardDescription class="text-gray-400">Средний балл</CardDescription>
        <CardTitle class="text-2xl font-extrabold font-sans tabular-nums @[250px]/card:text-3xl text-emerald-400">
          {{ props.averageScore }}%
        </CardTitle>
        <CardAction>
          <Badge class="bg-emerald-600/20 text-emerald-400 border-emerald-500/30">
            <IconTrendingUp class="size-3 mr-1" />
            {{ props.averageScore > 0 ? '+5%' : '0%' }}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div v-if="props.averageScore > 0" class="line-clamp-1 flex gap-2 font-medium text-emerald-400">
          Стабильный рост <IconTrendingUp class="size-4" />
        </div>
        <div v-else class="line-clamp-1 flex gap-2 font-medium text-gray-400 italic">
          Статистика собирается...
        </div>
      </CardFooter>
    </Card>

    <Card class="@container/card bg-black border-white/10 text-white hover:border-amber-500/20 transition-colors">
      <CardHeader>
        <CardDescription class="text-gray-400">Решено задач</CardDescription>
        <CardTitle class="text-2xl font-extrabold font-sans tabular-nums @[250px]/card:text-3xl text-amber-400">
          {{ props.totalSolved.toLocaleString() }}
        </CardTitle>
        <CardAction>
          <Badge class="bg-amber-600/20 text-amber-400 border-amber-500/30">
            <IconBrain class="size-3 mr-1" />
            {{ props.totalSolved > 0 ? 'Активен' : 'Новичок' }}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div v-if="props.totalSolved > 0" class="line-clamp-1 flex gap-2 font-medium text-amber-400">
          Топ 5% в Алгебре <IconTrendingUp class="size-4" />
        </div>
        <div v-else class="line-clamp-1 flex gap-2 font-medium text-gray-400 italic">
          Начни решать задачи!
        </div>
      </CardFooter>
    </Card>

    <Card class="@container/card bg-black border-white/10 text-white hover:border-blue-500/20 transition-colors">
      <CardHeader>
        <CardDescription class="text-gray-400">Пробные экзамены</CardDescription>
        <CardTitle class="text-2xl font-extrabold font-sans tabular-nums @[250px]/card:text-3xl text-blue-400">
          {{ props.examsDone }} / {{ props.examsTotal }}
        </CardTitle>
        <CardAction>
          <Badge class="bg-blue-600/20 text-blue-400 border-blue-500/30">
            <IconCircleCheck class="size-3 mr-1" />
            {{ props.examsDone > 0 ? 'Сдано' : 'Впереди' }}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div v-if="props.examsDone > 0" class="line-clamp-1 flex gap-2 font-medium text-blue-400">
          Результат улучшается <IconTrendingUp class="size-4" />
        </div>
        <div v-else class="line-clamp-1 flex gap-2 font-medium text-gray-400 italic">
          Пора попробовать пробник
        </div>
      </CardFooter>
    </Card>
  </div>
</template>
