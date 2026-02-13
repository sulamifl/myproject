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
</script>

<template>
  <div class="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
    <Card class="@container/card bg-black border-white/10 text-white">
      <CardHeader>
        <CardDescription class="text-gray-400">Topics Completed</CardDescription>
        <CardTitle class="text-2xl font-bold font-syne tabular-nums @[250px]/card:text-3xl">
          12 / 45
        </CardTitle>
        <CardAction>
          <Badge class="bg-dark-blue-600/20 text-dark-blue-400 border-dark-blue-500/30">
            <IconBook class="size-3 mr-1" />
            26%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div class="line-clamp-1 flex gap-2 font-medium text-dark-blue-400">
          +2 this week <IconTrendingUp class="size-4" />
        </div>
        <div class="text-gray-500">
          Algebra & Geometry progress
        </div>
      </CardFooter>
    </Card>

    <Card class="@container/card bg-black border-white/10 text-white">
      <CardHeader>
        <CardDescription class="text-gray-400">Average Score</CardDescription>
        <CardTitle class="text-2xl font-bold font-syne tabular-nums @[250px]/card:text-3xl">
          84%
        </CardTitle>
        <CardAction>
          <Badge class="bg-green-600/20 text-green-400 border-green-500/30">
            <IconTrendingUp class="size-3 mr-1" />
            +5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div class="line-clamp-1 flex gap-2 font-medium text-green-400">
          Improving consistently <IconTrendingUp class="size-4" />
        </div>
        <div class="text-gray-500">
          Based on last 10 practice sets
        </div>
      </CardFooter>
    </Card>

    <Card class="@container/card bg-black border-white/10 text-white">
      <CardHeader>
        <CardDescription class="text-gray-400">Solved Problems</CardDescription>
        <CardTitle class="text-2xl font-bold font-syne tabular-nums @[250px]/card:text-3xl">
          1,284
        </CardTitle>
        <CardAction>
          <Badge class="bg-purple-600/20 text-purple-400 border-purple-500/30">
            <IconBrain class="size-3 mr-1" />
            Active
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div class="line-clamp-1 flex gap-2 font-medium text-purple-400">
          Top 5% in Algebra <IconTrendingUp class="size-4" />
        </div>
        <div class="text-gray-500">
          Great consistency!
        </div>
      </CardFooter>
    </Card>

    <Card class="@container/card bg-black border-white/10 text-white">
      <CardHeader>
        <CardDescription class="text-gray-400">Mock Exams</CardDescription>
        <CardTitle class="text-2xl font-bold font-syne tabular-nums @[250px]/card:text-3xl">
          3 / 5
        </CardTitle>
        <CardAction>
          <Badge class="bg-dark-blue-600/20 text-dark-blue-400 border-dark-blue-500/30">
            <IconCircleCheck class="size-3 mr-1" />
            Done
          </Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1.5 text-sm">
        <div class="line-clamp-1 flex gap-2 font-medium text-dark-blue-400">
          Final exam in 12 days <IconTrendingUp class="size-4" />
        </div>
        <div class="text-gray-500">
          Keep it up!
        </div>
      </CardFooter>
    </Card>
  </div>
</template>
