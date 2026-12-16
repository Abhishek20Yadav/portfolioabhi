import { Router } from 'express'
import mongoose from 'mongoose'
import ContactMessage from '../models/ContactMessage.js'

const router = Router()
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

router.post('/', async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'The contact form is temporarily unavailable. Please email me directly.' })
    }
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : ''
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : ''
    const message = typeof req.body.message === 'string' ? req.body.message.trim() : ''

    if (name.length < 2 || name.length > 80) {
      return res.status(400).json({ message: 'Please enter a name between 2 and 80 characters.' })
    }
    if (email.length > 254 || !emailPattern.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' })
    }
    if (message.length < 10 || message.length > 3000) {
      return res.status(400).json({ message: 'Your message must be between 10 and 3,000 characters.' })
    }

    await ContactMessage.create({ name, email, message })
    return res.status(201).json({ message: 'Thanks for reaching out. Your message has been sent.' })
  } catch (error) {
    return next(error)
  }
})

export default router
