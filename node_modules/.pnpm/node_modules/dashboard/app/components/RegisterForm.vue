<script setup lang="ts">
import { ref } from 'vue'
import type { HTMLAttributes } from "vue"
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const isLoading = ref(false)
const error = ref('')

async function handleSubmit(e: Event) {
  e.preventDefault()
  if (password.value !== confirmPassword.value) {
    error.value = "Passwords don't match"
    return
  }

  isLoading.value = true
  error.value = ''

  try {
    const { $supabase } = useNuxtApp()
    const { error: signUpError } = await $supabase.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: {
          name: name.value
        }
      }
    })

    if (signUpError) throw signUpError
    
    navigateTo('/')
  } catch (err: any) {
    error.value = err.message
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <form :class="cn('flex flex-col gap-6', props.class)" @submit="handleSubmit">
    <div class="grid gap-6">
      <div class="flex flex-col items-center gap-2 text-center">
        <h1 class="text-3xl font-extrabold font-sans text-white tracking-tight">
          Создать аккаунт
        </h1>
        <p class="text-gray-400 text-sm">
          Присоединяйся к commonly и начни путь в математике
        </p>
      </div>
      
      <div v-if="error" class="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg text-center">
        {{ error }}
      </div>

      <div class="grid gap-4">
        <div class="grid gap-1.5">
          <Label for="name" class="text-gray-300 ml-1">Имя</Label>
          <Input 
            id="name" 
            type="text" 
            v-model="name"
            placeholder="Иван Иванов" 
            required 
            :disabled="isLoading"
            class="bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-brand-purple h-11"
          />
        </div>

        <div class="grid gap-1.5">
          <Label for="email" class="text-gray-300 ml-1">Электронная почта</Label>
          <Input 
            id="email" 
            type="email" 
            v-model="email"
            placeholder="pochta@example.com" 
            required 
            :disabled="isLoading"
            class="bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-brand-purple h-11"
          />
        </div>

        <div class="grid gap-1.5">
          <Label for="password" class="text-gray-300 ml-1">Пароль</Label>
          <Input 
            id="password" 
            type="password" 
            v-model="password"
            placeholder="••••••••"
            required 
            :disabled="isLoading"
            class="bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-brand-purple h-11"
          />
        </div>

        <div class="grid gap-1.5">
          <Label for="confirm" class="text-gray-300 ml-1">Подтвердите пароль</Label>
          <Input 
            id="confirm" 
            type="password" 
            v-model="confirmPassword"
            placeholder="••••••••"
            required 
            :disabled="isLoading"
            class="bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-brand-purple h-11"
          />
        </div>
      </div>

      <Button type="submit" class="w-full bg-brand-purple hover:bg-brand-purple-deep text-white h-11 font-bold transition-all duration-300 shadow-lg shadow-brand-purple/20" :disabled="isLoading">
        <span v-if="isLoading">Регистрация...</span>
        <span v-else>Зарегистрироваться</span>
      </Button>

      <div class="relative text-center text-xs text-gray-500 uppercase tracking-widest after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-white/5">
        <span class="relative z-10 bg-black px-2">Or continue with</span>
      </div>

      <Button variant="outline" type="button" class="w-full border-white/10 bg-white/5 hover:bg-white/10 text-white h-11">
        <svg xmlns="http://www.w3.org/2000/svg" class="size-4 mr-2" viewBox="0 0 24 24">
          <path
            d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            fill="currentColor"
          />
        </svg>
        GitHub
      </Button>

      <div class="text-center text-sm text-gray-400">
        Уже есть аккаунт?
        <a href="/dashboard/login" class="text-brand-purple hover:text-brand-purple-deep font-bold transition-colors">
          Войти
        </a>
      </div>
    </div>
  </form>
</template>
