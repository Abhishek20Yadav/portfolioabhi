import mongoose from 'mongoose'

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI
  if (!uri && process.env.NODE_ENV !== 'production') {
    console.warn('MONGODB_URI is not set; contact messages will be unavailable until MongoDB is configured.')
    return false
  }
  if (!uri) throw new Error('MONGODB_URI is missing. Add it to the server environment.')

  await mongoose.connect(uri)
  console.log('MongoDB connected')
  return true
}
