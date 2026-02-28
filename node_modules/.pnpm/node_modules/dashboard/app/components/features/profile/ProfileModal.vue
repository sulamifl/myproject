<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits(['update:open', 'updated'])

const name = ref('')
const email = ref('')
const loading = ref(false)

async function fetchUser() {
  const { $supabase } = useNuxtApp()
  const { data: { user } } = await $supabase.auth.getUser()
  if (user) {
    name.value = user.user_metadata?.name || ''
    email.value = user.email || ''
  }
}

onMounted(() => {
  fetchUser()
})

// Watch for open change to refetch
watch(() => props.open, (newVal) => {
  if (newVal) fetchUser()
})

async function handleUpdate() {
  loading.value = true
  const { $supabase } = useNuxtApp()
  const { error } = await $supabase.auth.updateUser({
    data: { name: name.value }
  })
  
  loading.value = false
  if (!error) {
    emit('updated')
    emit('update:open', false)
  } else {
    alert(error.message)
  }
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="bg-black border-white/10 text-white sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle class="text-xl font-bold">Настройки профиля</DialogTitle>
        <DialogDescription class="text-gray-400">
          Здесь вы можете изменить свое имя для отображения в системе.
        </DialogDescription>
      </DialogHeader>
      <div class="grid gap-6 py-6">
        <div class="grid gap-2">
          <Label for="name" class="text-sm font-medium text-gray-300">Ваше имя</Label>
          <Input id="name" v-model="name" placeholder="Введите имя" class="bg-white/5 border-white/10 text-white h-11 focus:border-brand-purple/50 transition-colors" />
        </div>
        <div class="grid gap-2">
          <Label for="email" class="text-sm font-medium text-gray-500">Email (нельзя изменить)</Label>
          <Input id="email" v-model="email" disabled class="bg-white/5 border-white/20 text-gray-500 h-11" />
        </div>
      </div>
      <DialogFooter class="sm:justify-start">
        <Button type="submit" @click="handleUpdate" :disabled="loading" class="w-full sm:w-auto bg-brand-purple hover:bg-brand-purple-deep text-white font-bold h-11 px-8 transition-all">
          {{ loading ? 'Сохранение...' : 'Сохранить изменения' }}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
