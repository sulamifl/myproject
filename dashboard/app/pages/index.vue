<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppSidebar from "@/components/AppSidebar.vue"
import DataTable from "@/components/DataTable.vue"
import SectionCards from "@/components/SectionCards.vue"
import SiteHeader from "@/components/SiteHeader.vue"
import MathTopicDetail from "@/components/features/math/MathTopicDetail.vue"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { useMathContent } from '@/queries/math'
import { useMathState } from '@/composables/useMathState'
import { Skeleton } from '@/components/ui/skeleton'

definePageMeta({
  layout: false,
})

const { data, status } = useMathContent()
const { selectedLevel, selectedTopicId, setTopicId } = useMathState()
const isLoading = computed(() => status.value === 'pending')

const selectedTopic = computed(() => {
  if (!data.value || selectedTopicId.value === null) return null
  return data.value.find((t: any) => t.id === selectedTopicId.value)
})

// Calculate stats from data
const stats = computed(() => {
  if (!data.value || data.value.length === 0) {
    return {
      totalTopics: 0,
      completedTopics: 0,
      averageScore: 0,
      totalSolved: 0,
      examsDone: 0,
      examsTotal: 10 // Default total exams
    }
  }

  const totalTopics = data.value.length
  const completedTopics = data.value.filter((t: any) => t.status === 'Completed').length
  const averageScore = Math.round(data.value.reduce((acc: number, t: any) => acc + (t.score || 0), 0) / totalTopics)
  
  // Only count problems from completed topics as 'solved'
  const totalSolved = data.value.reduce((acc: number, t: any) => 
    t.status === 'Completed' ? acc + (t.problems?.length || 0) : acc, 
  0)

  return {
    totalTopics,
    completedTopics,
    averageScore,
    totalSolved,
    examsDone: completedTopics > 0 ? 1 : 0, // Mock exam logic
    examsTotal: 10
  }
})

function handleSelectTopic(topic: any) {
  setTopicId(topic.id)
}

function handleBack() {
  setTopicId(null)
}
</script>

<template>
  <SidebarProvider
    :style="{
      '--sidebar-width': 'calc(var(--spacing) * 64)',
      '--header-height': 'calc(var(--spacing) * 14)',
    }"
    class="bg-black dark"
  >
    <AppSidebar variant="inset" />
    <SidebarInset class="bg-black border-l border-white/5">
      <SiteHeader />
      <div class="flex flex-1 flex-col bg-black overflow-hidden">
        <div class="@container/main flex flex-1 flex-col gap-4 overflow-y-auto">
          <div v-if="selectedTopic" class="py-6 lg:py-8">
            <MathTopicDetail :topic="selectedTopic" @back="handleBack" />
          </div>
          
          <div v-else class="flex flex-col gap-6 py-6 lg:gap-8 lg:py-8">
            <SectionCards 
              :total-topics="stats.totalTopics"
              :completed-topics="stats.completedTopics"
              :average-score="stats.averageScore"
              :total-solved="stats.totalSolved"
              :exams-done="stats.examsDone"
              :exams-total="stats.examsTotal"
            />
            <div class="px-4 lg:px-6">
              <div class="bg-black/50 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                <div class="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
                  <h2 class="text-lg font-extrabold font-sans text-white">Последние темы</h2>
                  <span class="text-xs text-gray-400">Последние 5 активностей</span>
                </div>
                <div v-if="isLoading" class="p-6 space-y-4">
                  <Skeleton class="h-12 w-full bg-white/5" />
                  <Skeleton class="h-12 w-full bg-white/5" />
                  <Skeleton class="h-12 w-full bg-white/5" />
                </div>
                <DataTable 
                  v-else 
                  :data="data || []" 
                  class="border-0" 
                  @select-topic="handleSelectTopic"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>

