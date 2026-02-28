<script setup lang="ts">
import { useMathState } from '@/composables/useMathState'

const { selectedLevel, setLevel } = useMathState()

const levels = [
  { value: '1-4', label: '1-4 класс' },
  { value: '5-8', label: '5-8 класс' },
  { value: '9-11', label: '9-11 класс' },
]

function handleLevelChange(value: string) {
  setLevel(value)
}
</script>

<template>
  <div class="flex items-center gap-2">
    <span class="text-xs font-medium text-gray-400 uppercase tracking-wider">Level:</span>
    <Select :model-value="selectedLevel" @update:model-value="handleLevelChange">
      <SelectTrigger class="w-[140px] bg-white/5 border-white/10 text-white h-8 text-sm focus:ring-dark-blue-500">
        <SelectValue placeholder="Select level" />
      </SelectTrigger>
      <SelectContent class="bg-black border-white/10 text-white">
        <SelectItem 
          v-for="level in levels" 
          :key="level.value" 
          :value="level.value"
          class="focus:bg-white/10 focus:text-white cursor-pointer"
        >
          {{ level.label }}
        </SelectItem>
      </SelectContent>
    </Select>
  </div>
</template>
