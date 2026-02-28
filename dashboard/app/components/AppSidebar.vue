```
<script setup lang="ts">
import {
  IconBook,
  IconBrain,
  IconChartBar,
  IconCircleCheck,
  IconDelta,
  IconFileText,
  IconLayoutDashboard,
  IconMessageChatbot,
  IconSettings,
  IconTower,
} from "@tabler/icons-vue"

import NavDocuments from '@/components/NavDocuments.vue'
import NavMain from '@/components/NavMain.vue'
import NavCourses from '@/components/NavCourses.vue'
import NavSecondary from '@/components/NavSecondary.vue'
import NavUser from '@/components/NavUser.vue'
import { useCourses } from '@/composables/useCourses'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useMathState } from '@/composables/useMathState'

const { selectedLevel } = useMathState()
const { selectedCourses } = useCourses()

const levels = [
  { value: '1-4', label: '1-4 класс' },
  { value: '5-8', label: '5-8 класс' },
  { value: '9-11', label: '9-11 класс' },
]

const data = {
  user: {
    name: "Student",
    email: "student@commonly.app",
    avatar: "https://avatar.vercel.sh/student",
  },
  navMain: [
    {
      title: "Главная",
      url: "/dashboard",
      icon: IconLayoutDashboard,
      isActive: true,
    },
    {
      title: "Темы",
      url: "#",
      icon: IconBook,
      items: [
        { title: "Алгебра", url: "#" },
        { title: "Геометрия", url: "#" },
        { title: "Тригонометрия", url: "#" },
        { title: "Мат. анализ", url: "#" },
      ],
    },
    {
      title: "Практика",
      url: "#",
      icon: IconCircleCheck,
      items: [
        { title: "Задачи", url: "#" },
        { title: "Пробные экзамены", url: "#" },
        { title: "История решений", url: "#" },
      ],
    },
    {
      title: "Статистика",
      url: "#",
      icon: IconChartBar,
    },
  ],
  navSecondary: [
    {
      title: "Настройки",
      url: "#",
      icon: IconSettings,
    },
  ],
}
</script>

<template>
  <Sidebar collapsible="offcanvas" class="bg-black text-white border-r-white/10">
    <SidebarHeader class="border-b border-white/10 pb-4">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            as-child
            class="data-[slot=sidebar-menu-button]:!p-1.5 mb-4"
          >
            <a href="/dashboard">
              <span class="text-xl font-extrabold font-sans tracking-tight text-brand-purple hover:text-brand-purple-deep transition-colors">commonly</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="data.navMain" />
      <NavCourses :courses="selectedCourses" />
      <NavSecondary :items="data.navSecondary" class="mt-auto" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="data.user" />
    </SidebarFooter>
  </Sidebar>
</template>
