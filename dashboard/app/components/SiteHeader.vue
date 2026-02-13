<script setup lang="ts">
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
</script>

<template>
  <header class="flex h-(--header-height) shrink-0 items-center gap-2 bg-black text-white border-white/10 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
    <div class="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
      <SidebarTrigger class="-ml-1 hover:text-dark-blue-400 transition-colors" />
      <Separator
        orientation="vertical"
        class="mx-2 bg-white/10 data-[orientation=vertical]:h-4"
      />
      <h1 class="text-base font-bold font-syne tracking-tight">
        Student Portal
      </h1>
      <div class="ml-auto flex items-center gap-2">
        <!-- Add student info or theme toggle here later -->
      </div>
    </div>
  </header>
</template>
