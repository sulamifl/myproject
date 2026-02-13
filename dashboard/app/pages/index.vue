<script lang="ts">
export const iframeHeight = "900px"
export const description = "Commonly Student Dashboard - Math Preparation"
</script>

<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue"
import ChartAreaInteractive from "@/components/ChartAreaInteractive.vue"
import DataTable from "@/components/DataTable.vue"
import SectionCards from "@/components/SectionCards.vue"
import SiteHeader from "@/components/SiteHeader.vue"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

definePageMeta({
  layout: false,
})

const data = [
  {
    id: 1,
    header: "Algebra: Quadratic Equations",
    type: "Practice",
    status: "In Progress",
    target: "20",
    limit: "15",
    reviewer: "AI Tutor",
  },
  {
    id: 2,
    header: "Geometry: Pythagorean Theorem",
    type: "Video Lesson",
    status: "Done",
    target: "10",
    limit: "10",
    reviewer: "AI Tutor",
  },
  {
    id: 3,
    header: "Trigonometry: Unit Circle",
    type: "Quiz",
    status: "Not Started",
    target: "15",
    limit: "0",
    reviewer: "AI Tutor",
  },
  {
    id: 4,
    header: "Calculus: Derivatives",
    type: "Practice",
    status: "In Progress",
    target: "30",
    limit: "5",
    reviewer: "AI Tutor",
  },
  {
    id: 5,
    header: "Probability: Basic Theory",
    type: "Video Lesson",
    status: "Done",
    target: "12",
    limit: "12",
    reviewer: "AI Tutor",
  },
]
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
          <div class="flex flex-col gap-6 py-6 lg:gap-8 lg:py-8">
            <SectionCards />
            <div class="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <div class="px-4 lg:px-6">
              <div class="bg-black/50 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                <div class="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
                  <h2 class="text-lg font-bold font-syne text-white">Recent Math Topics</h2>
                  <span class="text-xs text-gray-400">Showing last 5 activities</span>
                </div>
                <DataTable :data="data" class="border-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
