import express from 'express'
import { verifyToken, checkRole } from '../middleware/auth.js'

const router = express.Router()

router.get('/dashboard', verifyToken, checkRole(['admin']), (req, res) => {
  res.json({ message: 'Welcome, Admin!' })
})

export default router
