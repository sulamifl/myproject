<script setup lang="ts">
import {
  IconCreditCard,
  IconDotsVertical,
  IconLogout,
  IconNotification,
  IconUserCircle,
} from "@tabler/icons-vue"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { ref, onMounted, watch } from 'vue'
import ProfileModal from '@/components/features/profile/ProfileModal.vue'

interface User {
  name: string
  email: string
  avatar: string
}

const props = defineProps<{
  user: User
}>()

const currentUser = ref<User>(props.user)
const isProfileOpen = ref(false)

async function fetchUserData() {
  const { $supabase } = useNuxtApp()
  const { data: { user } } = await $supabase.auth.getUser()
  if (user) {
    currentUser.value = {
      ...props.user,
      name: user.user_metadata?.name || user.email?.split('@')[0] || 'Пользователь',
      email: user.email || ''
    }
  }
}

onMounted(async () => {
  await fetchUserData()
})

async function handleLogout() {
  const { $supabase } = useNuxtApp()
  await $supabase.auth.signOut()
  navigateTo('/login')
}

const { isMobile } = useSidebar()
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <SidebarMenuButton
            size="lg"
            class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <Avatar class="h-8 w-8 rounded-lg grayscale">
              <AvatarImage :src="currentUser.avatar" :alt="currentUser.name" />
              <AvatarFallback class="rounded-lg">
                CN
              </AvatarFallback>
            </Avatar>
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-medium">{{ currentUser.name }}</span>
              <span class="text-muted-foreground truncate text-xs">
                {{ currentUser.email }}
              </span>
            </div>
            <IconDotsVertical class="ml-auto size-4" />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          class="w-(--reka-dropdown-menu-trigger-width) min-w-56 rounded-lg bg-black border-white/10 text-white"
          :side="isMobile ? 'bottom' : 'right'"
          :side-offset="4"
          align="end"
        >
          <DropdownMenuLabel class="p-0 font-normal">
            <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
              <Avatar class="h-8 w-8 rounded-lg">
                <AvatarImage :src="currentUser.avatar" :alt="currentUser.name" />
                <AvatarFallback class="rounded-lg">
                  CN
                </AvatarFallback>
              </Avatar>
              <div class="grid flex-1 text-left text-sm leading-tight">
                <span class="truncate font-medium">{{ currentUser.name }}</span>
                <span class="text-muted-foreground truncate text-xs">
                  {{ currentUser.email }}
                </span>
              </div>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator class="bg-white/10" />
          <DropdownMenuGroup>
            <DropdownMenuItem class="focus:bg-white/10 cursor-pointer" @click="isProfileOpen = true">
              <IconUserCircle />
              Аккаунт
            </DropdownMenuItem>
            <DropdownMenuItem class="focus:bg-white/10">
              <IconCreditCard />
              Подписка
            </DropdownMenuItem>
            <DropdownMenuItem class="focus:bg-white/10">
              <IconNotification />
              Уведомления
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator class="bg-white/10" />
          <DropdownMenuItem @click="handleLogout" class="text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer">
            <IconLogout />
            Выйти
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  </SidebarMenu>
  <ProfileModal v-model:open="isProfileOpen" @updated="fetchUserData" />
</template>
