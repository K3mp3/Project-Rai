import mongoose from 'mongoose'

export default defineNitroPlugin(async (nitroApp) => {
  const config = useRuntimeConfig()
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ai-radio'

  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')
  } catch (e) {
    console.error('Error connecting to MongoDB:', e)
  }
})
