export default defineNuxtRouteMiddleware(async (to, from) => {
    if (import.meta.server) return

    const { $supabase } = useNuxtApp()
    if (!$supabase) return // Fallback just in case plugin hasn't loaded 

    const { data: { session } } = await $supabase.auth.getSession()
    const user = session?.user

    const publicPaths = ['/login', '/register']
    const isPublicPath = publicPaths.includes(to.path)

    // Если пользователь не залогинен и пытается зайти не на публичную страницу
    if (!user && !isPublicPath) {
        return navigateTo('/login')
    }

    // Если пользователь залогинен и пытается зайти на публичную страницу
    if (user && isPublicPath) {
        return navigateTo('/')
    }
})
