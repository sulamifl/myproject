<script lang="ts">
export const iframeHeight = "800px"
export const description = "A dashboard with sidebar, data table, and analytics cards."
</script>

<script setup lang="ts">
import { ref, computed } from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'
import ChartAreaInteractive from '@/components/ChartAreaInteractive.vue'
import DataTable from '@/components/DataTable.vue'
import SectionCards from '@/components/SectionCards.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import MathTopicDetail from '@/components/features/math/MathTopicDetail.vue'
import { useMathState } from '@/composables/useMathState'

const { data: mathContent } = useMathContent()
const { selectedTopicId, setTopicId } = useMathState()

const data = computed(() => {
  return mathContent.value || []
})

// Progress Metrics
const totalTopics = computed(() => data.value.length)
const completedTopics = computed(() => data.value.filter(t => t.status === 'Completed').length)
const totalSolved = computed(() => data.value.reduce((acc, t) => acc + (t.problems?.length || 0), 0))
const averageScore = computed(() => {
  const completed = data.value.filter(t => t.score > 0)
  if (completed.length === 0) return 0
  return Math.round(completed.reduce((acc, t) => acc + t.score, 0) / completed.length)
})

const selectedTopic = computed(() => {
  if (!selectedTopicId.value) return null
  return data.value.find(t => t.id === selectedTopicId.value) || null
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
    :style=" {
      '--sidebar-width': 'calc(var(--spacing) * 72)',
      '--header-height': 'calc(var(--spacing) * 12)',
    }"
  >
    <AppSidebar variant="inset" />
    <SidebarInset>
      <SiteHeader />
      <div class="flex flex-1 flex-col">
        <div class="@container/main flex flex-1 flex-col gap-2">
          <div v-if="!selectedTopic" class="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards 
              :total-topics="totalTopics"
              :completed-topics="completedTopics"
              :average-score="averageScore"
              :total-solved="totalSolved"
            />
            <div class="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <DataTable :data="data" @select-topic="handleSelectTopic" />
          </div>
          
          <div v-else class="py-4 md:py-6">
            <MathTopicDetail :topic="selectedTopic" @back="handleBack" />
          </div>
        </div>
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
