<script setup lang="ts">
import { IconSettings, IconCheck } from "@tabler/icons-vue"
import { useCourses } from "@/composables/useCourses"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"

const { allCourses, selectedCourseIds, toggleCourse, validSelectedCount } = useCourses()
</script>

<template>
  <Dialog>
    <DialogTrigger as-child>
      <Button variant="default" class="px-6 h-10 bg-brand-purple-deep hover:bg-brand-purple text-white font-black text-sm transition-all duration-300 shadow-lg shadow-brand-purple-deep/20 rounded-lg">
        Выбрать курсы
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-black border-white/10 text-white max-w-2xl">
      <DialogHeader class="pb-4 border-b border-white/10 text-left">
        <DialogTitle class="text-white text-xl font-extrabold">Настройка обучения</DialogTitle>
        <DialogDescription class="text-gray-400">
          Выберите классы и предметы. Вы можете выбрать несколько вариантов.
        </DialogDescription>
      </DialogHeader>
      
      <div class="py-6 space-y-8 overflow-y-auto max-h-[60vh] px-2">
        <!-- Математика Section -->
        <div class="space-y-4">
          <h3 class="text-xs font-black text-brand-purple uppercase tracking-[0.2em]">Математика</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div 
              v-for="course in allCourses.filter(c => c.id.startsWith('math'))" 
              :key="course.id"
              class="flex items-center space-x-3 p-3 rounded-xl border border-white/5 hover:bg-white/10 hover:border-brand-purple/30 transition-all cursor-pointer group"
              @click="toggleCourse(course.id)"
              :class="{'bg-brand-purple/5 border-brand-purple/20': selectedCourseIds.includes(course.id)}"
            >
              <Checkbox 
                :id="course.id" 
                :checked="selectedCourseIds.includes(course.id)"
                class="border-white/20 data-[state=checked]:bg-brand-purple data-[state=checked]:border-brand-purple"
              />
              <Label 
                :for="course.id" 
                class="flex-1 cursor-pointer text-[13px] font-bold leading-tight group-hover:text-white transition-colors"
                :class="selectedCourseIds.includes(course.id) ? 'text-white' : 'text-gray-400'"
              >
                {{ course.title.replace('Математика ', '') }}
              </Label>
            </div>
          </div>
        </div>

        <!-- Алгебра Section -->
        <div class="space-y-4">
          <h3 class="text-xs font-black text-brand-purple uppercase tracking-[0.2em]">Алгебра</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div 
              v-for="course in allCourses.filter(c => c.id.startsWith('algebra'))" 
              :key="course.id"
              class="flex items-center space-x-3 p-3 rounded-xl border border-white/5 hover:bg-white/10 hover:border-brand-purple/30 transition-all cursor-pointer group"
              @click="toggleCourse(course.id)"
              :class="{'bg-brand-purple/5 border-brand-purple/20': selectedCourseIds.includes(course.id)}"
            >
              <Checkbox 
                :id="course.id" 
                :checked="selectedCourseIds.includes(course.id)"
                class="border-white/20 data-[state=checked]:bg-brand-purple data-[state=checked]:border-brand-purple"
              />
              <Label 
                :for="course.id" 
                class="flex-1 cursor-pointer text-[13px] font-bold leading-tight group-hover:text-white transition-colors"
                :class="selectedCourseIds.includes(course.id) ? 'text-white' : 'text-gray-400'"
              >
                {{ course.title.replace('Алгебра ', '') }}
              </Label>
            </div>
          </div>
        </div>
      </div>

      <DialogFooter class="pt-4 border-t border-white/10 sm:justify-between items-center">
        <p class="text-xs text-gray-500 mb-4 sm:mb-0">
          Выбрано курсов: <span class="text-brand-purple font-bold">{{ validSelectedCount }}</span>
        </p>
        <DialogClose as-child>
          <Button class="bg-brand-purple-deep hover:bg-brand-purple text-white font-black px-8 h-10 transition-all duration-300 shadow-lg shadow-brand-purple-deep/40 rounded-lg uppercase tracking-wider text-xs">
            Сохранить изменения
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
