<script setup lang="ts">
import { Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-vue-next'

const client = useSupabaseClient()
const user = useSupabaseUser()
const router = useRouter()

const form = ref({
  email: '',
  password: '',
  fullName: ''
})

const loading = ref(false)
const errorMsg = ref('')
const successMsg = ref('')

const handleSignUp = async () => {
  loading.value = true
  errorMsg.value = ''
  successMsg.value = ''

  try {
    const { data, error } = await client.auth.signUp({
      email: form.value.email,
      password: form.value.password,
      options: {
        data: {
          full_name: form.value.fullName
        }
      }
    })

    if (error) throw error

    successMsg.value = 'Check your email for the confirmation link.'
    
    // Optional: Redirect if session is established (if email confirmation is disabled)
    if (data.session) {
       router.push('/')
    }

  } catch (error: any) {
    errorMsg.value = error.message
  } finally {
    loading.value = false
  }
}

// Redirect if already logged in
watchEffect(() => {
  if (user.value) {
    router.push('/')
  }
})
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-surface border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
      
      <!-- Background Glow -->
      <div class="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      
      <div class="relative z-10">
        <h1 class="text-3xl font-bold mb-2 text-center">Create Account</h1>
        <p class="text-gray-400 text-center mb-8">Join the AI Radio revolution</p>

        <form @submit.prevent="handleSignUp" class="space-y-4">
          
          <!-- Full Name -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-gray-300 ml-1">Full Name</label>
            <div class="relative">
              <User class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                v-model="form.fullName"
                type="text" 
                placeholder="John Doe" 
                required
                class="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>
          </div>

          <!-- Email -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-gray-300 ml-1">Email</label>
            <div class="relative">
              <Mail class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                v-model="form.email"
                type="email" 
                placeholder="hello@example.com" 
                required
                class="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>
          </div>

          <!-- Password -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-gray-300 ml-1">Password</label>
            <div class="relative">
              <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                v-model="form.password"
                type="password" 
                placeholder="••••••••" 
                required
                minlength="6"
                class="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>
          </div>

          <!-- Messages -->
          <div v-if="errorMsg" class="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle class="w-4 h-4" />
            {{ errorMsg }}
          </div>
          
          <div v-if="successMsg" class="p-3 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-2 text-green-400 text-sm">
            <CheckCircle class="w-4 h-4" />
            {{ successMsg }}
          </div>

          <button 
            type="submit" 
            :disabled="loading"
            class="w-full bg-gradient-to-r from-primary to-secondary py-3 rounded-xl font-bold text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
            <span v-if="loading">Creating account...</span>
            <span v-else>Sign Up</span>
          </button>
        </form>

        <p class="text-center mt-6 text-gray-400 text-sm">
          Already have an account? 
          <NuxtLink to="/login" class="text-primary hover:text-primary-dark font-medium transition-colors">Log in</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
