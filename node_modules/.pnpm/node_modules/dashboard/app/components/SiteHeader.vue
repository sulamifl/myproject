<script setup lang="ts">
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import MathLevelSelector from './MathLevelSelector.vue'
import CourseSelector from './features/home/CourseSelector.vue'
</script>

<template>
  <header class="flex h-(--header-height) shrink-0 items-center gap-2 bg-black text-white border-white/10 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
    <div class="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
      <SidebarTrigger class="-ml-1 hover:text-brand-purple transition-colors" />
      <div class="ml-auto flex items-center gap-4">
        <CourseSelector />
      </div>
    </div>
  </header>
</template>
