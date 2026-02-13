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
import NavSecondary from '@/components/NavSecondary.vue'
import NavUser from '@/components/NavUser.vue'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

const data = {
  user: {
    name: "Student",
    email: "student@commonly.app",
    avatar: "https://avatar.vercel.sh/student",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: IconLayoutDashboard,
      isActive: true,
    },
    {
      title: "Math Topics",
      url: "#",
      icon: IconBook,
      items: [
        { title: "Algebra", url: "#" },
        { title: "Geometry", url: "#" },
        { title: "Trigonometry", url: "#" },
        { title: "Calculus", url: "#" },
      ],
    },
    {
      title: "Practice",
      url: "#",
      icon: IconCircleCheck,
      items: [
        { title: "Problem Sets", url: "#" },
        { title: "Mock Exams", url: "#" },
        { title: "Previous Tasks", url: "#" },
      ],
    },
    {
      title: "AI Math Tutor",
      url: "#",
      icon: IconMessageChatbot,
    },
    {
      title: "Statistics",
      url: "#",
      icon: IconChartBar,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
    },
  ],
}
</script>

<template>
  <Sidebar collapsible="offcanvas" class="bg-black text-white border-r-white/10">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            as-child
            class="data-[slot=sidebar-menu-button]:!p-1.5"
          >
            <a href="/dashboard">
              <IconDelta class="!size-5 text-dark-blue-400" />
              <span class="text-xl font-black font-syne tracking-tight text-white hover:text-dark-blue-400 transition-colors">commonly</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="data.navMain" />
      <NavSecondary :items="data.navSecondary" class="mt-auto" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="data.user" />
    </SidebarFooter>
  </Sidebar>
</template>
