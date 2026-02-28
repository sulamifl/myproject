<script setup lang="ts">
import { IconChevronRight } from "@tabler/icons-vue"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar'
import {
  CollapsibleRoot,
  CollapsibleContent,
  CollapsibleTrigger,
} from 'reka-ui'
import { useMathState } from '@/composables/useMathState'

const { setTopicAndLevel } = useMathState()

interface Unit {
  id: string
  title: string
}

interface Course {
  id: string
  title: string
  units: Unit[]
}

defineProps<{
  courses: Course[]
}>()
</script>

<template>
  <SidebarGroup v-if="courses.length > 0">
    <SidebarGroupLabel>Мои курсы</SidebarGroupLabel>
    <SidebarMenu>
      <CollapsibleRoot
        v-for="course in courses"
        :key="course.id"
        as="div"
        class="group/collapsible"
      >
        <SidebarMenuItem>
          <CollapsibleTrigger as-child>
            <SidebarMenuButton :tooltip="course.title">
              <span class="flex-1 text-left truncate">{{ course.title }}</span>
              <IconChevronRight class="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              <SidebarMenuSubItem
                v-for="unit in course.units"
                :key="unit.id"
              >
                <SidebarMenuSubButton
                  as-child
                  class="cursor-pointer transition-colors hover:bg-brand-purple/10 group/item"
                >
                  <NuxtLink 
                    to="/" 
                    @click="setTopicAndLevel(course.id, unit.id)"
                    class="flex w-full items-center"
                  >
                    <span class="group-hover/item:text-brand-purple transition-colors">{{ unit.title }}</span>
                  </NuxtLink>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </CollapsibleRoot>
    </SidebarMenu>
  </SidebarGroup>
</template>
